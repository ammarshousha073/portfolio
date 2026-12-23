"use client";
import { useRef, useState, type FormEvent } from "react";
import { gsap, useGSAP, throwable, MOVE, WIDE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Head, Rise } from "./Section";

const STEPS = {
  idle: "Type something. It lands on every device your friend has open.",
  api: "The API checks that you two are friends, then saves the message.",
  redis: "Redis knows which sockets your friend has open right now.",
  done: "Socket.IO delivers it to both devices at once, no refresh.",
};

function Live() {
  const box = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("Ahlan, Ammar!");
  const [got, setGot] = useState<string[]>([]);
  const [step, setStep] = useState<keyof typeof STEPS>("idle");
  const busy = useRef(false);

  useGSAP(() => {
    const draw = () => {
      const b = box.current!, r = b.getBoundingClientRect();
      const c = (n: string) => { const q = b.querySelector(`[data-n=${n}]`)!.getBoundingClientRect(); return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2]; };
      const [y, a, d, l, p] = ["you", "api", "redis", "laptop", "phone"].map(c);
      const link = (id: string, s: number[], e: number[]) => {
        const wide = Math.abs(e[0] - s[0]) > Math.abs(e[1] - s[1]), mx = (s[0] + e[0]) / 2, my = (s[1] + e[1]) / 2;
        b.querySelector(`#${id}`)!.setAttribute("d", wide ? `M${s}C${mx},${s[1]} ${mx},${e[1]} ${e}` : `M${s}C${s[0]},${my} ${e[0]},${my} ${e}`);
      };
      link("lk1", y, a); link("lk2", a, d); link("lk3", a, l); link("lk4", a, p);
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(box.current!);
    return () => ro.disconnect();
  }, { scope: box });

  const send = (e: FormEvent) => {
    e.preventDefault();
    const msg = text.trim();
    if (!msg || busy.current) return;
    const land = () => { setGot((g) => [...g.slice(-2), msg]); setStep("done"); busy.current = false; };
    if (!window.matchMedia(MOVE).matches) return land();
    busy.current = true; setStep("api");
    const ride = (path: string, back = false) => ({ motionPath: { path, align: path, alignOrigin: [0.5, 0.5] as [number, number], start: back ? 1 : 0, end: back ? 0 : 1 }, ease: "power2.inOut" });
    const pop = (n: string) => ({ keyframes: { scale: [1, 1.12, 1] }, duration: 0.5, ease: "power2.out", id: n });
    gsap.timeline()
      .set(".pk", { opacity: 0, scale: 1 }).set(".pk1", { opacity: 1 })
      .to(".pk1", { ...ride("#lk1"), duration: 0.9 }).to("[data-n=api]", pop("a"), "-=.1")
      .add(() => setStep("redis"))
      .to(".pk1", { ...ride("#lk2"), duration: 0.6 }).to("[data-n=redis]", pop("r"), "-=.1")
      .to(".pk1", { ...ride("#lk2", true), duration: 0.6 })
      .set(".pk2", { opacity: 1 })
      .to(".pk1", { ...ride("#lk3"), duration: 0.8 }).to(".pk2", { ...ride("#lk4"), duration: 0.8 }, "<")
      .set(".pk", { opacity: 0 }).add(land)
      .to("[data-n=laptop],[data-n=phone]", pop("d"));
  };

  return (
    <div className="live">
      <div className="live-copy">
        <h3>Send a message through it</h3>
        <form onSubmit={send}>
          <label htmlFor="msg">Your message</label>
          <div className="field"><input id="msg" name="msg" value={text} maxLength={40} autoComplete="off" onChange={(e) => setText(e.target.value)} /><button type="submit" className="btn pink">Send it</button></div>
        </form>
        <p aria-live="polite">{STEPS[step]}</p>
        <p className="note">This is a drawing of the real flow. Nothing leaves your browser.</p>
      </div>
      <div className="flow" ref={box}>
        <svg aria-hidden="true"><path id="lk1" /><path id="lk2" /><path id="lk3" /><path id="lk4" /></svg>
        <div className="node" data-n="you">You</div>
        <div className="node hot" data-n="api">Express API</div>
        <div className="node" data-n="redis">Redis</div>
        {["laptop", "phone"].map((d) => (
          <div key={d} className={`dev ${d}`} data-n={d}><span>{`Friend’s ${d}`}</span><ul>{got.map((g, i) => <li key={i + g}>{g}</li>)}</ul></div>
        ))}
        <i className="pk pk1" aria-hidden="true" /><i className="pk pk2" aria-hidden="true" />
      </div>
    </div>
  );
}

export function Orbit() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      gsap.timeline({ scrollTrigger: { trigger: ".ob-stage", start: "center center", end: "+=190%", pin: true, scrub: 0.6 }, defaults: { ease: "power2.inOut" } })
        .from(".ob-desk", { rotationX: 48, scale: 0.72, yPercent: 14, duration: 1, transformOrigin: "50% 100%" })
        .from(".ob-phone.one", { xPercent: 170, rotation: 34, duration: 1 }, 0.35)
        .from(".ob-phone.two", { xPercent: -170, rotation: -34, duration: 1 }, 0.35)
        .from(".ob-desk .over", { clipPath: "inset(0 100% 0 0)", duration: 1, ease: "none" }, 1.5)
        .from(".ob-phone.one .over", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "none" }, 1.5)
        .to(".ob-phone.two", { yPercent: -9, duration: 1 }, 1.5).to(".ob-phone.one", { yPercent: 7, duration: 1 }, 1.5)
        .to({}, { duration: 0.35 });
    });
    const d = throwable(".slide", root.current);
    mm.add(MOVE, () => {
      gsap.from(".slide", { x: (i, el) => el.parentElement.clientWidth / 2 - el.offsetLeft - el.offsetWidth / 2, rotation: (i) => (i - 3) * 9, ease: "none", scrollTrigger: { trigger: ".slides", start: "top 95%", end: "top 35%", scrub: 0.8 } });
    });
    return () => d.forEach((x) => x.kill());
  }, { scope: root });
  return (
    <section ref={root} id="orbit" className="sheet t-plum">
      <Rise />
      <Head title="orbit" fx="swing" className="big" tools={["TypeScript", "Express 5", "MongoDB", "Redis", "GraphQL", "Socket.IO", "AWS S3", "React 19"]} links={[["Read the code", "https://github.com/ammarshousha073/fullstack-social-app"]]}>
        A whole social network, from the database to the phone screen. Posts, friends, threaded comments and live group chat.
      </Head>
      <div className="ob-stage">
        <figure className="ob-desk"><Pic n="orbit-d-dark" w={1800} h={1125} alt="orbit home feed in the dark theme" /><Pic className="over" n="orbit-d-chat" w={1800} h={1125} alt="orbit group chat" /></figure>
        <figure className="ob-phone two"><Pic n="orbit-m-chat" w={780} h={1688} alt="orbit direct chat on a phone" /></figure>
        <figure className="ob-phone one"><Pic n="orbit-m-home" w={780} h={1688} alt="orbit feed on a phone, dark theme" /><Pic className="over" n="orbit-m-light" w={780} h={1688} alt="The same feed in the light theme" /></figure>
      </div>
      <Live />
      <div className="slides">{[1, 2, 3, 4, 5, 6, 7].map((i) => <figure key={i} className="slide"><Pic n={`orbit-slide-${i}`} w={900} h={1125} alt={["orbit cover", "orbit architecture: React, Express, MongoDB, Redis and S3", "Backend code that sends a message only between friends", "Frontend code that receives messages live", "Direct and group chat", "orbit on three phones", "The list of orbit features"][i - 1]} /></figure>)}</div>
    </section>
  );
}
