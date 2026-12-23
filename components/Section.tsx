"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, SplitText, throwable, MOVE } from "@/lib/motion";

/** The coloured sheet that rises over the previous one, its top edge flattening as it comes. */
export function Rise() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOVE, () => {
      gsap.fromTo(ref.current, { scaleY: 0 }, { keyframes: { scaleY: [0, 1, 0], easeEach: "sine.inOut" }, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top bottom", end: "top top", scrub: true } });
    });
  });
  return <div ref={ref} className="rise" aria-hidden="true" />;
}

type Fx = "swing" | "roll" | "drop" | "skid";
const FROM: Record<Fx, gsap.TweenVars> = {
  swing: { rotation: -110, transformOrigin: "50% 260%", opacity: 0, stagger: 0.07, duration: 1.4, ease: "expo.out" },
  roll: { xPercent: 260, rotation: 200, opacity: 0, stagger: 0.05, duration: 1.2, ease: "expo.out" },
  drop: { yPercent: -190, rotation: () => gsap.utils.random(-50, 50), opacity: 0, stagger: 0.04, duration: 1.1, ease: "bounce.out" },
  skid: { xPercent: -140, skewX: 38, opacity: 0, stagger: 0.03, duration: 1, ease: "expo.out" },
};

export function Title({ children, fx, className }: { children: string; fx: Fx; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOVE, () => {
      const split = SplitText.create(ref.current, { type: "words,chars", charsClass: "ch" });
      gsap.from(split.chars, { ...FROM[fx], scrollTrigger: { trigger: ref.current, start: "top 84%" } });
      return () => split.revert();
    });
  }, { scope: ref });
  return <h2 ref={ref} className={`title ${className ?? ""}`}>{children}</h2>;
}

/** The tools behind a project, as stickers anyone can pick up and move. */
export function Stickers({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    const li = gsap.utils.toArray<HTMLElement>("li", ref.current);
    li.forEach((el, i) => gsap.set(el, { rotation: [-4, 3, -2, 5, -5, 2][i % 6] }));
    gsap.matchMedia().add(MOVE, () => {
      gsap.from(li, { scale: 0, stagger: 0.05, duration: 0.7, ease: "back.out(2)", scrollTrigger: { trigger: ref.current, start: "top 90%" } });
    });
    const d = throwable(li, ref.current!.closest("section"));
    return () => d.forEach((x) => x.kill());
  }, { scope: ref });
  return <ul ref={ref} className="stickers">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function Head({ title, fx, children, tools, links, className }: { title: string; fx: Fx; children: ReactNode; tools: string[]; links?: [string, string][]; className?: string }) {
  return (
    <header className={`head ${className ?? ""}`}>
      <Title fx={fx}>{title}</Title>
      <div className="head-side">
        <p>{children}</p>
        {links && <div className="links">{links.map(([t, h]) => <a key={h} className="btn line" href={h} target="_blank" rel="noreferrer">{t}</a>)}</div>}
        <Stickers items={tools} />
      </div>
    </header>
  );
}
