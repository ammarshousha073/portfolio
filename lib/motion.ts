"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable, InertiaPlugin, SplitText, MotionPathPlugin, DrawSVGPlugin);

export const MOVE = "(prefers-reduced-motion: no-preference)";
export const WIDE = "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

let top = 60;
/** Makes things on the desk pick-up-able: they lift, lean into the throw, then settle. */
export function throwable(targets: gsap.DOMTarget, bounds?: Element | null, onGrab?: () => void) {
  return Draggable.create(targets, {
    type: "x,y",
    inertia: true,
    bounds: bounds ?? undefined,
    edgeResistance: 0.65,
    dragClickables: true,
    allowContextMenu: true,
    minimumMovement: 6,
    zIndexBoost: false,
    onDragStart() {
      onGrab?.();
      this.target.style.zIndex = String(++top);
      gsap.to(this.target, { rotation: 0, scale: 1.05, duration: 0.25 });
    },
    onDrag() {
      gsap.to(this.target, { rotation: gsap.utils.clamp(-13, 13, this.deltaX * 1.3), duration: 0.3 });
    },
    onDragEnd() {
      gsap.to(this.target, { rotation: gsap.utils.random(-5, 5), scale: 1, duration: 0.7, ease: "power3.out" });
    },
  });
}

export { gsap, useGSAP, ScrollTrigger, SplitText };
