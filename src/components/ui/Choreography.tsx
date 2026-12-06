"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, CustomEase, useGSAP);

// House ease: fast attack, long precise settle (machined, not bouncy).
CustomEase.create("mash", "M0,0 C0.16,1 0.3,1 1,1");

/**
 * Site-wide scroll choreography, driven by data attributes so sections stay server components.
 * Each attribute owns exactly one element's transform/opacity; nothing here touches
 * elements that already carry a CSS animation.
 *
 *  data-reveal="lines"  heading: words rise and un-tilt out of line masks
 *  data-reveal="up"     list: direct children rise in a stagger
 *  data-draw            svg: strokes (.ill-stroke) draw themselves in
 *  data-progress        rail: scaleX (or scaleY with ="y") scrubbed to its parent's scroll
 *  data-kinetic         hero lines: drift apart as the hero scrolls away
 *  data-kinetic-row     hero footer row: lifts and fades on the way out
 *  data-kinetic-bg      hero 3D backdrop: sinks, shrinks and dims on the way out
 *  data-marquee         band: endless loop that speeds up and leans with scroll velocity
 *  data-magnetic        wrapper: pulls toward the cursor (fine pointers only)
 *  data-scramble        mono label: decodes from glyph noise into its text
 *  data-chars           big type: characters flip up from below in sequence
 *  data-parallax="n"    element: drifts ±n% vertically across its section
 *  data-wipe            curtain: scaleY 1 -> 0 to unveil what sits under it
 */
export default function Choreography() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);
        const enter = (el: Element, start = "top 85%") => ({ trigger: el, start, once: true });

        // Headings: split into masked lines, words rise with a slight tilt that settles.
        q("[data-reveal='lines']").forEach((el) => {
          SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 115,
                rotate: 6,
                transformOrigin: "0% 100%",
                duration: 1.1,
                ease: "mash",
                stagger: 0.045,
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              }),
          });
        });

        // Lists and grids: children rise in sequence.
        q("[data-reveal='up']").forEach((list) => {
          gsap.from(list.children, {
            y: 56,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.09,
            scrollTrigger: { trigger: list, start: "top 82%", once: true },
          });
        });

        // Line illustrations draw themselves.
        q<SVGSVGElement>("svg[data-draw]").forEach((svg) => {
          const strokes = svg.querySelectorAll(".ill-stroke:not([stroke-dasharray])");
          if (!strokes.length) return;
          gsap.fromTo(
            strokes,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 1.6,
              ease: "power2.inOut",
              stagger: { each: 0.035, from: "start" },
              scrollTrigger: { trigger: svg, start: "top 88%", once: true },
            },
          );
        });

        // Mono labels decode like a terminal readout.
        q("[data-scramble]").forEach((el) => {
          const text = el.textContent ?? "";
          gsap.to(el, {
            duration: Math.min(1.6, 0.4 + text.length * 0.03),
            scrambleText: { text, chars: "01/<>_#", revealDelay: 0.15, speed: 0.6 },
            scrollTrigger: enter(el, "top 90%"),
          });
        });

        // Oversized numerals: characters flip up in sequence.
        q("[data-chars]").forEach((el) => {
          SplitText.create(el, {
            type: "chars",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.chars, {
                yPercent: 60,
                rotateX: -80,
                autoAlpha: 0,
                transformPerspective: 800,
                transformOrigin: "50% 100%",
                duration: 1.4,
                ease: "mash",
                stagger: 0.12,
                scrollTrigger: enter(el, "top 80%"),
              }),
          });
        });

        // Depth: slow vertical drift against the scroll.
        q("[data-parallax]").forEach((el) => {
          const n = Number(el.dataset.parallax) || 10;
          const host = el.closest("section") ?? el;
          gsap.fromTo(
            el,
            { yPercent: -n },
            { yPercent: n, ease: "none", scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Curtains lift to unveil stages and media.
        q("[data-wipe]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 1 },
            { scaleY: 0, duration: 1.3, ease: "expo.inOut", scrollTrigger: { trigger: el.parentElement, start: "top 82%", once: true } },
          );
        });

        // Progress rails fill with scroll.
        q("[data-progress]").forEach((rail) => {
          const axis = rail.dataset.progress === "y" ? "scaleY" : "scaleX";
          gsap.fromTo(
            rail,
            { [axis]: 0 },
            {
              [axis]: 1,
              ease: "none",
              scrollTrigger: { trigger: rail.parentElement, start: "top 75%", end: "bottom 55%", scrub: 0.8 },
            },
          );
        });

        // Hero: kinetic type on the way out.
        const hero = document.querySelector("[data-kinetic-hero]");
        if (hero) {
          const st = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 };
          q("[data-kinetic]").forEach((line, i) => {
            gsap.to(line, { xPercent: i % 2 ? 9 : -6, ease: "none", scrollTrigger: st });
          });
          q("[data-kinetic-bg]").forEach((bg) => {
            gsap.to(bg, { yPercent: 18, scale: 0.92, autoAlpha: 0.25, ease: "none", scrollTrigger: st });
          });
          q("[data-kinetic-row]").forEach((row) => {
            gsap.to(row, { y: -60, autoAlpha: 0.15, ease: "none", scrollTrigger: st });
          });
        }

        // Marquee: endless loop; scroll velocity boosts speed, flips direction and leans the band.
        q("[data-marquee]").forEach((band) => {
          const track = band.querySelector("[data-marquee-track]");
          if (!track) return;
          const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
          const skew = gsap.quickTo(band, "skewX", { duration: 0.5, ease: "power3.out" });
          let dir = 1;
          // once scrolling pauses, ease back to cruise speed and stand the band upright
          const settle = gsap
            .delayedCall(0.12, () => {
              gsap.to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out", overwrite: true });
              skew(0);
            })
            .pause();
          ScrollTrigger.create({
            trigger: band,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
            onUpdate: (self) => {
              const v = self.getVelocity();
              dir = self.direction;
              const boost = 1 + Math.min(Math.abs(v) / 300, 6);
              gsap.to(loop, { timeScale: dir * boost, duration: 0.25, overwrite: true });
              skew(gsap.utils.clamp(-10, 10, v / -180));
              settle.restart(true);
            },
          });
        });
      });

      // Magnetic CTAs: desktop pointers only.
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const cleanups: Array<() => void> = [];
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.38);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
