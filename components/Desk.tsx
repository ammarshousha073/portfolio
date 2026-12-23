"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, throwable, MOVE } from "@/lib/motion";
import { CV, PROJECTS } from "@/lib/data";
import { Pic } from "./Pic";

const TOOLS = ["Node.js", "NestJS", "Redis", "MongoDB", "GraphQL", "Socket.IO"];
const POSES = [
  { n: "me-campus-s", w: 1039, h: 1772, ground: "sky", alt: "Ammar Shousha in a navy sweater, hands in his pockets" },
  { n: "me-hall-s", w: 796, h: 1913, ground: "sun", alt: "Ammar Shousha smiling in a grey three-piece suit" },
  { n: "me-garden-s", w: 526, h: 1038, ground: "peach", alt: "Ammar Shousha smiling in a black suit" },
];
type Mode = "scatter" | "orbit" | "line";
const MODES: [Mode, string][] = [["scatter", "Scatter"], ["orbit", "Orbit"], ["line", "Line up"]];

export function Desk() {
  const root = useRef<HTMLElement>(null);
  const mode = useRef<Mode | "free">("scatter");
  const [shown, setShown] = useState<Mode | "free">("scatter");
  const [pose, setPose] = useState(0);
  const api = useRef<{ go: (m: Mode) => void; spinPose: (cb: () => void) => void } | null>(null);

  useGSAP((_, safe) => {
    const s = root.current!;
    const wins = gsap.utils.toArray<HTMLElement>(".win", s);
    const tags = gsap.utils.toArray<HTMLElement>(".tag", s);
    const still = !window.matchMedia(MOVE).matches;
    const tilt = [-7, 5, 3, -4, 7, -5];
    let spin = 0.5, ready = Infinity;

    // Every layout is an offset from where the stylesheet already put the window.
    const at = (m: Mode, i: number): gsap.TweenVars => {
      const W = s.clientWidth, H = s.clientHeight, el = wins[i], small = W < 760;
      const x0 = el.offsetLeft, y0 = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
      if (m === "scatter") return { x: 0, y: 0, rotation: tilt[i], scale: 1, zIndex: i === 1 || i === 5 ? 24 : 6 + i };
      if (m === "line") {
        const n = small ? 3 : 6, scale = Math.min(1, (W * 0.92) / n / (w * 1.06));
        const cx = W * 0.04 + ((W * 0.92) / n) * ((i % n) + 0.5);
        const cy = small ? H * (0.62 + 0.13 * Math.floor(i / n)) : H * 0.62 + (i % 2 ? 16 : -16);
        return { x: cx - w / 2 - x0, y: cy - h / 2 - y0, rotation: 0, scale, zIndex: 30 + i };
      }
      const a = spin + (i * Math.PI) / 3, d = Math.sin(a), r = Math.min(W * 0.38, 620);
      return { x: W / 2 - w / 2 + Math.cos(a) * r - x0, y: H * 0.56 - h / 2 + d * H * 0.13 - Math.cos(a) * H * 0.05 - y0, rotation: 0, scale: 0.6 + 0.22 * (d + 1), zIndex: d > 0 ? 22 + Math.round(d * 7) : 9 + Math.round(d * 5) };
    };
    const go = (m: Mode) => {
      mode.current = m; setShown(m);
      wins.forEach((w, i) => gsap.to(w, { ...at(m, i), duration: still ? 0 : 1.1, ease: "expo.out", delay: still ? 0 : i * 0.035, overwrite: true }));
      tags.forEach((t, i) => gsap.to(t, { x: 0, y: 0, rotation: [-8, 6, 9, 4, -7, 8][i], duration: still ? 0 : 1, ease: "expo.out", overwrite: true }));
      ready = m === "orbit" ? performance.now() + 1350 : Infinity;
    };
    api.current = {
      go: safe!(go) as (m: Mode) => void,
      spinPose: safe!((cb: () => void) => {
        if (still) return cb();
        gsap.timeline().to(".me-in", { scaleX: 0, duration: 0.17, ease: "power2.in", onComplete: cb }).to(".me-in", { scaleX: 1, duration: 0.7, ease: "elastic.out(1,.55)" }, "+=.03");
        wins.forEach((w) => gsap.fromTo(w.firstElementChild, { scale: 1 }, { scale: 1.07, duration: 0.18, yoyo: true, repeat: 1 }));
      }) as (cb: () => void) => void,
    };
    // Fetch the other two photos early, so changing him never shows an empty desk.
    const early = gsap.delayedCall(2, () => POSES.slice(1).forEach((x) => { new Image().src = `/work/${x.n}.webp`; }));
    wins.forEach((w, i) => gsap.set(w, at("scatter", i)));

    const drags = throwable([...wins, ...tags], s, () => { mode.current = "free"; setShown("free"); });
    const onResize = () => { if (mode.current !== "free" && mode.current !== "orbit") wins.forEach((w, i) => gsap.set(w, at(mode.current as Mode, i))); };
    window.addEventListener("resize", onResize);

    let onMove: ((e: PointerEvent) => void) | undefined;
    let over = false;
    const enter = () => { over = true; }, leave = () => { over = false; };
    wins.forEach((w) => { w.addEventListener("pointerenter", enter); w.addEventListener("pointerleave", leave); w.addEventListener("focus", enter); w.addEventListener("blur", leave); });
    const tick = (_t: number, dt: number) => {
      if (mode.current !== "orbit" || over || performance.now() < ready) return;
      spin += dt * 0.00034;
      wins.forEach((w, i) => gsap.set(w, at("orbit", i)));
    };

    if (!still) {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(".desk-name .l", { yPercent: 130, rotation: () => gsap.utils.random(-35, 35), scale: 0.4, stagger: 0.045, duration: 1.1, ease: "back.out(1.7)" })
        .from(".me-in", { yPercent: 70, duration: 1.2 }, 0.15)
        .from(wins, { x: (i) => s.clientWidth / 2 - wins[i].offsetLeft - wins[i].offsetWidth / 2, y: (i) => s.clientHeight * 0.7 - wins[i].offsetTop, scale: 0.15, rotation: 0, stagger: 0.07, duration: 1.2 }, 0.4)
        .from(tags, { scale: 0, stagger: 0.06, duration: 0.8, ease: "back.out(2)" }, 0.95)
        .from(".desk-foot > *", { y: 50, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.9);
      wins.forEach((w, i) => gsap.to(w.querySelector(".win-in"), { y: -12 - (i % 3) * 5, rotation: i % 2 ? 1.4 : -1.4, duration: 2.3 + i * 0.23, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      const depth = [...wins, ...tags].map((w, i) => ({ x: gsap.quickTo(w.querySelector(".float"), "x", { duration: 1 }), y: gsap.quickTo(w.querySelector(".float"), "y", { duration: 1 }), k: 14 + (i % 4) * 9 }));
      const nx = gsap.quickTo(".desk-name", "x", { duration: 1.1 }), mx = gsap.quickTo(".me-float", "x", { duration: 0.9 });
      onMove = (e) => {
        const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
        nx(-x * 46); mx(x * 24); depth.forEach((d) => { d.x(-x * d.k * 1.6); d.y(-y * d.k); });
      };
      s.addEventListener("pointermove", onMove);
      gsap.ticker.add(tick);
      // Leaving: the camera drops, he stays a moment longer than the desk does.
      gsap.timeline({ scrollTrigger: { trigger: s, start: "top top", end: "bottom top", scrub: true } })
        .to(".desk-name", { yPercent: 90, ease: "none" }, 0).to(".me", { yPercent: 16, ease: "none" }, 0).to(".desk-foot", { opacity: 0, ease: "none", duration: 0.2 }, 0);
    }
    return () => {
      early.kill(); drags.forEach((d) => d.kill()); window.removeEventListener("resize", onResize); gsap.ticker.remove(tick);
      if (onMove) s.removeEventListener("pointermove", onMove);
      wins.forEach((w) => { w.removeEventListener("pointerenter", enter); w.removeEventListener("pointerleave", leave); w.removeEventListener("focus", enter); w.removeEventListener("blur", leave); });
    };
  }, { scope: root });

  const p = POSES[pose];
  return (
    <section ref={root} id="top" className={`desk g-${p.ground}`}>
      <h1 className="desk-name" aria-label="Ammar Shousha">
        {["Ammar", "Shousha"].map((w) => <span key={w} className="word" aria-hidden="true">{[...w].map((c, i) => <span key={i} className="l">{c}</span>)}</span>)}
      </h1>
      {PROJECTS.map((x, i) => (
        <a key={x.id} href={`#${x.id}`} className={`win win-${i + 1} t-${x.tone}`}>
          <span className="float"><span className="win-in"><Pic n={x.img} w={x.w} h={x.h} alt="" eager /><span className="win-name">{x.name}</span></span></span>
        </a>
      ))}
      <button type="button" className="me" onClick={() => api.current?.spinPose(() => setPose((v) => (v + 1) % 3))}>
        <span className="me-float"><span className="me-in"><Pic n={p.n} w={p.w} h={p.h} alt={`${p.alt}. Press to change the photo.`} eager /></span></span>
      </button>
      {TOOLS.map((t, i) => <span key={t} className={`tag tag-${i + 1}`} aria-hidden="true"><span className="float"><span className="tag-in">{t}</span></span></span>)}
      <div className="desk-foot">
        <div>
          <p>Backend developer in Cairo. I build APIs, then the apps around them.</p>
          <div className="links"><a className="btn solid" href="#orbit">See the work</a><a className="btn line" href={CV} download>Download CV</a></div>
        </div>
        <div className="modes" role="group" aria-label="Arrange the desk">
          {MODES.map(([m, label]) => <button key={m} type="button" aria-pressed={shown === m} onClick={() => api.current?.go(m)}>{label}</button>)}
        </div>
      </div>
    </section>
  );
}
