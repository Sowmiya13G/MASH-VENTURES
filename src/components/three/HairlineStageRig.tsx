"use client";

import { useEffect, useRef, useState } from "react";

type ZoneId = "footprint" | "clearance" | "crowd";

type ZoneMeta = {
  id: ZoneId;
  label: string;
  spec: string;
  yOffsetRest: number;
  pts: [number, number][];
};

/**
 * Isometric 2:1 projection helpers (Hairline 10-rule architecture:
 * rounded isometric solids, opaque fills for back-to-front occlusion,
 * outer silhouette + dim interior crease, single active highlight stroke,
 * rest-pose hit testing, and offscreen/reduced-motion sleep).
 */
const COS = 0.894427; // cos(26.565deg)
const SIN = 0.447214; // sin(26.565deg)

function iso(x: number, y: number, z: number, cx = 200, cy = 124, scale = 0.86): [number, number] {
  const sx = cx + (x - y) * COS * scale;
  const sy = cy + (x + y) * SIN * scale - z * scale;
  return [Number(sx.toFixed(2)), Number(sy.toFixed(2))];
}

function makeRoundedRectRing(halfW: number, halfD: number, r: number, steps = 4): [number, number][] {
  const corners = [
    { cx: halfW - r, cy: -halfD + r, a0: -Math.PI / 2, a1: 0 },
    { cx: halfW - r, cy: halfD - r, a0: 0, a1: Math.PI / 2 },
    { cx: -halfW + r, cy: halfD - r, a0: Math.PI / 2, a1: Math.PI },
    { cx: -halfW + r, cy: -halfD + r, a0: Math.PI, a1: (3 * Math.PI) / 2 },
  ];
  const pts: [number, number][] = [];
  for (const c of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = c.a0 + ((c.a1 - c.a0) * i) / steps;
      pts.push([c.cx + Math.cos(a) * r, c.cy + Math.sin(a) * r]);
    }
  }
  return pts;
}

function polyPath(pts: [number, number][], close = true): string {
  if (!pts.length) return "";
  const head = `M${pts[0][0]},${pts[0][1]}`;
  const tail = pts
    .slice(1)
    .map((p) => `L${p[0]},${p[1]}`)
    .join("");
  return close ? `${head}${tail}Z` : `${head}${tail}`;
}

/** Compute 2D convex hull (Monotone Chain) so prism silhouette stays crisp without internal vertical lines. */
function convexHull(points: [number, number][]): [number, number][] {
  const pts = [...points].sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
  const cross = (o: [number, number], a: [number, number], b: [number, number]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: [number, number][] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: [number, number][] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function buildSlabPaths(halfW: number, halfD: number, radius: number, z0: number, z1: number) {
  const outer2D = makeRoundedRectRing(halfW, halfD, radius);
  const inner2D = makeRoundedRectRing(halfW - 2.4, halfD - 2.4, Math.max(2, radius - 2.4));

  const botScreen = outer2D.map(([x, y]) => iso(x, y, z0));
  const topScreen = outer2D.map(([x, y]) => iso(x, y, z1));
  const silhouette = convexHull([...botScreen, ...topScreen]);

  // Visible front top crease (bottom-facing arc in screen space: +x and +y indices)
  const creaseScreen = inner2D.map(([x, y]) => iso(x, y, z1));
  return {
    silhouettePath: polyPath(silhouette, true),
    creasePath: polyPath(creaseScreen, true),
  };
}

const ZONES: Record<ZoneId, ZoneMeta> = {
  footprint: {
    id: "footprint",
    label: "pedestal",
    spec: "2.4 m unit height, static or walkaround core",
    yOffsetRest: 18,
    pts: [
      [158, 125],
      [242, 125],
      [242, 196],
      [158, 196],
    ],
  },
  clearance: {
    id: "clearance",
    label: "access 1.4 m",
    spec: "1.4 m step-free entry & roaming corridor",
    yOffsetRest: 8,
    pts: [
      [112, 110],
      [288, 110],
      [288, 224],
      [112, 224],
    ],
  },
  crowd: {
    id: "crowd",
    label: "audience 360",
    spec: "Full 360-degree guest photo & crowd line",
    yOffsetRest: 0,
    pts: [
      [62, 86],
      [338, 86],
      [338, 256],
      [62, 256],
    ],
  },
};

export default function HairlineStageRig() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<SVGGElement>(null);
  const corridorRef = useRef<SVGGElement>(null);
  const crowdRef = useRef<SVGGElement>(null);
  const beaconRef = useRef<SVGGElement>(null);

  // Rest-pose default highlight starts on "footprint" (Rule 05: designed rest pose, never flat)
  const [activeZone, setActiveZone] = useState<ZoneId>("footprint");
  const activeZoneRef = useRef<ZoneId>("footprint");
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const crowdPaths = buildSlabPaths(92, 92, 14, -14, -4);
  const corridorPaths = buildSlabPaths(58, 58, 10, -2, 8);
  const pedestalPaths = buildSlabPaths(26, 26, 7, 10, 22);
  const beaconPaths = buildSlabPaths(10, 10, 4, 24, 58);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onHidden = () => {
      visibleRef.current = !document.hidden;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting && !document.hidden;
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);
    document.addEventListener("visibilitychange", onHidden);

    let rafId = 0;
    let lastTime = performance.now();
    // Animated lift offsets (delta-damped cleanly)
    const cur = { crowd: 0, corridor: 0, pedestal: -3, beacon: -5 };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (visibleRef.current) {
        const zone = activeZoneRef.current;
        const tCrowd = zone === "crowd" ? -6 : 0;
        const tCorridor = zone === "clearance" ? -7 : zone === "crowd" ? -2 : 0;
        const tPedestal = zone === "footprint" ? -9 : -2;
        const tBeacon = zone === "footprint" ? -14 + pointerTiltRef.current.y * 3 : -4;

        if (reducedMotionRef.current) {
          cur.crowd = tCrowd;
          cur.corridor = tCorridor;
          cur.pedestal = tPedestal;
          cur.beacon = tBeacon;
        } else {
          const factor = 1 - Math.exp(-8 * dt);
          cur.crowd += (tCrowd - cur.crowd) * factor;
          cur.corridor += (tCorridor - cur.corridor) * factor;
          cur.pedestal += (tPedestal - cur.pedestal) * factor;
          cur.beacon += (tBeacon - cur.beacon) * factor;
        }

        if (crowdRef.current) crowdRef.current.setAttribute("transform", `translate(0 ${cur.crowd.toFixed(2)})`);
        if (corridorRef.current) corridorRef.current.setAttribute("transform", `translate(0 ${cur.corridor.toFixed(2)})`);
        if (pedestalRef.current) pedestalRef.current.setAttribute("transform", `translate(0 ${cur.pedestal.toFixed(2)})`);
        if (beaconRef.current) {
          const driftX = reducedMotionRef.current ? 0 : pointerTiltRef.current.x * 2.5;
          beaconRef.current.setAttribute("transform", `translate(${driftX.toFixed(2)} ${cur.beacon.toFixed(2)})`);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  /** Rule 01: Hit-test strictly against static rest coordinates, never current animated transform. */
  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const vx = ((e.clientX - rect.left) / rect.width) * 400;
    const vy = ((e.clientY - rect.top) / rect.height) * 200;
    pointerTiltRef.current = {
      x: Math.max(-1, Math.min(1, (vx - 200) / 150)),
      y: Math.max(-1, Math.min(1, (vy - 108) / 85)),
    };

    const distCenter = Math.hypot(vx - 200, (vy - 110) * 1.45);
    if (distCenter < 44) setActiveZone("footprint");
    else if (distCenter < 86) setActiveZone("clearance");
    else setActiveZone("crowd");
  };

  const handlePointerLeave = () => {
    pointerTiltRef.current = { x: 0, y: 0 };
    setActiveZone("footprint");
  };

  const activeMeta = ZONES[activeZone];

  return (
    <div
      ref={wrapRef}
      className="mt-5 rounded-xl border border-white/10 bg-[#0d0e11] px-4 py-3"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-chrome/80">Venue footprint geometry</span>
        <span className="font-mono text-[11px] tabular-nums text-cyber-gold">{activeMeta.label}</span>
      </div>

      <svg
        viewBox="0 0 400 200"
        className="mx-auto mt-1 block h-36 w-full max-w-[320px] select-none touch-none sm:h-40"
        role="img"
        aria-label="Interactive isometric stage footprint diagram showing 2.4m unit pedestal, 1.4m entry corridor, and audience perimeter"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Back-to-front painter's order (Rule 06: Honesty) */}
        <g ref={crowdRef}>
          <path
            d={crowdPaths.silhouettePath}
            fill="#0b0c0e"
            stroke={activeZone === "crowd" ? "#f59e0b" : "#3a3e47"}
            strokeWidth={activeZone === "crowd" ? 1.6 : 1.1}
            strokeLinejoin="round"
          />
          <path
            d={crowdPaths.creasePath}
            fill="none"
            stroke={activeZone === "crowd" ? "#f59e0b" : "#22252b"}
            strokeOpacity={activeZone === "crowd" ? 0.55 : 0.9}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>

        <g ref={corridorRef}>
          <path
            d={corridorPaths.silhouettePath}
            fill="#0b0c0e"
            stroke={activeZone === "clearance" ? "#f59e0b" : "#4a4f5a"}
            strokeWidth={activeZone === "clearance" ? 1.6 : 1.15}
            strokeLinejoin="round"
          />
          <path
            d={corridorPaths.creasePath}
            fill="none"
            stroke={activeZone === "clearance" ? "#f59e0b" : "#262930"}
            strokeOpacity={activeZone === "clearance" ? 0.6 : 0.9}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>

        <g ref={pedestalRef}>
          <path
            d={pedestalPaths.silhouettePath}
            fill="#0b0c0e"
            stroke={activeZone === "footprint" ? "#f59e0b" : "#5a606d"}
            strokeWidth={activeZone === "footprint" ? 1.7 : 1.2}
            strokeLinejoin="round"
          />
          <path
            d={pedestalPaths.creasePath}
            fill="none"
            stroke={activeZone === "footprint" ? "#f59e0b" : "#2c3038"}
            strokeOpacity={activeZone === "footprint" ? 0.65 : 0.9}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>

        <g ref={beaconRef}>
          <path
            d={beaconPaths.silhouettePath}
            fill="#0b0c0e"
            stroke={activeZone === "footprint" ? "#c90010" : "#646a76"}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          <path
            d={beaconPaths.creasePath}
            fill="none"
            stroke={activeZone === "footprint" ? "#c90010" : "#2e323b"}
            strokeOpacity={activeZone === "footprint" ? 0.6 : 0.85}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
        <p className="text-xs text-chrome/75">{activeMeta.spec}</p>
        <div className="flex gap-1.5" role="group" aria-label="Highlight zone">
          {(["footprint", "clearance", "crowd"] as ZoneId[]).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setActiveZone(z)}
              className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                activeZone === z
                  ? "bg-white/12 text-white"
                  : "text-chrome/60 hover:text-white"
              }`}
            >
              {z === "footprint" ? "Unit" : z === "clearance" ? "Corridor" : "Crowd"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
