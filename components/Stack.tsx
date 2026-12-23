"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, MOVE, WIDE } from "@/lib/motion";
import { Rise, Title } from "./Section";

const STOPS: [string, string, string[]][] = [
  ["The app sends it", "A tap in the browser becomes a request.", ["React 19", "TypeScript", "Tailwind CSS", "TanStack Query"]],
  ["The door opens", "Nginx takes it in on a server I set up.", ["Nginx", "AWS EC2"]],
  ["The route picks it up", "REST or GraphQL, whichever the screen needs.", ["Node.js", "Express", "NestJS", "GraphQL"]],
  ["The checks run", "Who are you, is this valid, have you tried too often?", ["JWT", "Google OAuth", "OTP", "Zod", "Rate limits"]],
  ["The data moves", "Documents, tables and a fast memory beside them.", ["MongoDB", "Mongoose", "MySQL", "Sequelize", "Redis"]],
  ["The answer lands", "Files go to S3. Everyone watching gets it live.", ["Socket.IO", "AWS S3", "Multer"]],
];

export function Stack() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root), box = q(".sk")[0] as HTMLElement, path = q("#line")[0] as unknown as SVGPathElement;
    const lay = () => {
      const r = box.getBoundingClientRect();
      const p = q(".pin").map((e) => { const b = e.getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; });
      let d = `M${p[0]}`;
      for (let i = 1; i < p.length; i++) {
        const [a, b] = p[i - 1], [x, y] = p[i];
        d += Math.abs(y - b) < 8 ? ` C${a + (x - a) / 3},${b - 34} ${a + ((x - a) * 2) / 3},${b + 34} ${x},${y}` : Math.abs(x - a) < 8 && window.innerWidth >= 900 ? ` L${r.width - 16},${b} C${r.width + 26},${b} ${r.width + 26},${y} ${r.width - 16},${y} L${x},${y}` : ` L${x},${y}`;
      }
      path.setAttribute("d", d);
    };
    lay(); ScrollTrigger.addEventListener("refreshInit", lay);
    const run = (wide: boolean) => {
      const li = q(".sk ol > li");
      gsap.set(".pack", { opacity: 1 }); li[0].classList.add("lit");
      gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: wide ? root.current : box, start: wide ? "top top" : "top 60%", end: wide ? "+=220%" : "bottom 60%", pin: wide ? ".sk-pin" : false, scrub: 0.5, invalidateOnRefresh: true, onUpdate: (s) => li.forEach((l, i) => l.classList.toggle("lit", s.progress >= i / 5 - 0.03)) } })
        .fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%" }, 0)
        .to(".pack", { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] } }, 0);
      return () => li.forEach((l) => l.classList.remove("lit"));
    };
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => run(true));
    mm.add(`${MOVE} and (max-width: 899px)`, () => run(false));
    return () => ScrollTrigger.removeEventListener("refreshInit", lay);
  }, { scope: root });
  return (
    <section ref={root} id="stack" className="sheet g-sun">
      <Rise />
      <div className="sk-pin">
        <Title fx="drop">Follow one request</Title>
        <div className="sk">
          <svg aria-hidden="true"><path id="line" /></svg>
          <span className="pack" aria-hidden="true">POST</span>
          <ol>{STOPS.map(([t, d, tools]) => <li key={t}><i className="pin" aria-hidden="true" /><h3>{t}</h3><p>{d}</p><ul>{tools.map((x) => <li key={x}>{x}</li>)}</ul></li>)}</ol>
        </div>
      </div>
    </section>
  );
}
