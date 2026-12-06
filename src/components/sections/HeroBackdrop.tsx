"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroModelBackdrop = dynamic(() => import("@/components/three/HeroModelBackdrop"), {
  ssr: false,
  loading: () => null,
});

/** Mounts the 3D backdrop only where WebGL exists; the headline never waits on it. */
export default function HeroBackdrop() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let gl = false;
    try {
      const c = document.createElement("canvas");
      gl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      gl = false;
    }
    queueMicrotask(() => setOk(gl));
  }, []);

  return ok ? <HeroModelBackdrop /> : null;
}
