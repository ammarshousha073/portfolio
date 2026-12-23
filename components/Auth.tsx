"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOVE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Head, Rise } from "./Section";

export function Auth() {
  const root = useRef<HTMLElement>(null), cmp = useRef<HTMLDivElement>(null), rng = useRef<HTMLInputElement>(null);
  const put = (v: number) => cmp.current!.style.setProperty("--p", String(v));
  useGSAP(() => {
    gsap.matchMedia().add(MOVE, () => {
      const o = { v: 96 };
      gsap.to(o, { v: 50, duration: 1.9, ease: "elastic.out(1,.6)", scrollTrigger: { trigger: cmp.current, start: "top 60%", once: true }, onStart: () => put(96), onUpdate: () => { put(o.v); rng.current!.value = String(o.v); } });
      gsap.from(".au-home", { yPercent: 40, rotation: 12, ease: "none", scrollTrigger: { trigger: ".au-home", start: "top bottom", end: "top 40%", scrub: 0.5 } });
    });
  }, { scope: root });
  return (
    <section ref={root} id="auth" className="sheet t-azure">
      <Rise />
      <Head title="Auth System" fx="skid" tools={["Node.js", "Express", "MySQL", "JavaScript"]} links={[["Read the code", "https://github.com/ammarshousha073/Authentication-System"]]}>
        Sign-up and login on Express and MySQL. Drag the handle to see the first version turn into the final one.
      </Head>
      <div className="au">
        <div ref={cmp} className="cmp">
          <Pic n="auth-v2" w={1600} h={844} alt="The final login page" />
          <div className="cmp-top"><Pic n="auth-v1" w={1600} h={844} alt="The first version of the login page" /></div>
          <span className="cmp-l">First version</span><span className="cmp-r">Final version</span>
          <i className="cmp-bar" aria-hidden="true" />
          <input ref={rng} type="range" min={0} max={100} defaultValue={50} step={0.5} aria-label="Compare the first and final login page" onChange={(e) => { gsap.killTweensOf(cmp.current); put(+e.target.value); }} />
        </div>
        <figure className="au-home"><Pic n="auth-home" w={1600} h={903} alt="The dashboard after signing in" /></figure>
      </div>
    </section>
  );
}
