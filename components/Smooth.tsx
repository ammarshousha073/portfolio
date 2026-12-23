"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOVE } from "@/lib/motion";

export function Smooth() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    let stop = () => {};
    if (window.matchMedia(MOVE).matches) {
      const lenis = new Lenis({ anchors: true, lerp: 0.11 });
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => { gsap.ticker.remove(tick); lenis.destroy(); };
    }
    return () => { window.removeEventListener("load", refresh); stop(); };
  }, []);
  return null;
}
