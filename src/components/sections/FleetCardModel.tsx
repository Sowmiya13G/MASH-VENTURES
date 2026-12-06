"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ModelTurntable = dynamic(() => import("@/components/three/HeroModelBackdrop"), {
  ssr: false,
  loading: () => null,
});

/**
 * Live 3D model for a fleet card. Mounts only while the card is near the viewport and
 * unmounts when it is well away, so the page never holds more WebGL contexts than it shows.
 */
export default function FleetCardModel({ slug = "bumblebee" }: { slug?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gl = false;
    try {
      const c = document.createElement("canvas");
      gl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      gl = false;
    }
    if (!gl) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {near && (
        <div className="backdrop-in absolute inset-0">
          <ModelTurntable distance={8} slug={slug} />
        </div>
      )}
    </div>
  );
}
