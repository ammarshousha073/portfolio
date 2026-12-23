"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/motion";

export function Nav() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    // The dot travels once around the ring from the top of the page to the bottom.
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => gsap.set(".nav-ring", { rotation: s.progress * 360 }) });
  }, { scope: root });
  return (
    <nav ref={root} className="nav" aria-label="Main">
      <a href="#top" aria-label="Back to the desk" className="nav-home"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="5" /><g className="nav-ring"><circle className="o" cx="16" cy="16" r="12" /><circle cx="16" cy="4" r="3" /></g></svg></a>
      <a href="#orbit">Work</a><a href="#stack">Stack</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
    </nav>
  );
}
