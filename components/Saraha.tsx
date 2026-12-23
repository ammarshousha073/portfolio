"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, throwable, MOVE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Rise, Stickers } from "./Section";

const SHOTS: [string, number, string][] = [["saraha-home", 908, "Saraha landing page"], ["saraha-login", 908, "Saraha sign-in page"], ["saraha-profile", 808, "Saraha profile page"], ["saraha-security", 808, "Saraha account security page"]];

export function Saraha() {
  const root = useRef<HTMLElement>(null), film = useRef<HTMLVideoElement>(null), held = useRef(false);
  const [on, setOn] = useState(false), [sound, setSound] = useState(false);
  useGSAP(() => {
    const v = film.current!, mm = gsap.matchMedia();
    const d = throwable(".shot", root.current);
    mm.add(MOVE, () => {
      ScrollTrigger.create({ trigger: v, start: "top 75%", end: "bottom 20%", onToggle: (s) => { if (s.isActive && !held.current) v.play().catch(() => {}); else v.pause(); } });
      gsap.fromTo(".ar", { "--w": 200, scale: 0.7 }, { "--w": 900, scale: 1, ease: "none", scrollTrigger: { trigger: ".ar", start: "top 95%", end: "top 25%", scrub: true } });
      gsap.from(".film", { rotation: -8, scale: 0.7, yPercent: 20, ease: "none", scrollTrigger: { trigger: ".film", start: "top bottom", end: "center center", scrub: 0.5 } });
      gsap.from(".shot", { yPercent: 130, rotation: (i) => (i % 2 ? 40 : -40), stagger: 0.12, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".shots", start: "top 85%" } });
    });
    return () => d.forEach((x) => x.kill());
  }, { scope: root });
  const toggle = () => { const v = film.current!; if (v.paused) { held.current = false; v.play().catch(() => {}); } else { held.current = true; v.pause(); } };
  return (
    <section ref={root} id="saraha" className="sheet t-sage">
      <Rise />
      <header className="sa-head">
        <h2><span className="ar" lang="ar" dir="rtl">صراحة</span><span className="title">Saraha</span></h2>
        <div className="head-side">
          <p>Anonymous messages in Arabic. Share one link, read what people really think, and delete what you like.</p>
          <div className="links"><a className="btn solid" href="https://16.192.80.117/app/" target="_blank" rel="noreferrer">Open the live app</a><a className="btn line" href="https://github.com/ammarshousha073/Saraha_application" target="_blank" rel="noreferrer">Read the code</a></div>
        </div>
      </header>
      <div className="film">
        <video ref={film} src="/work/saraha-film.mp4" poster="/work/saraha-poster.webp" width={1280} height={720} muted={!sound} loop playsInline preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} aria-label="A 46 second film introducing Saraha, in Arabic" />
        <div className="film-ctl"><button type="button" onClick={toggle}>{on ? "Pause" : "Play"}</button><button type="button" aria-pressed={sound} onClick={() => setSound((s) => !s)}>{sound ? "Mute" : "Sound on"}</button></div>
      </div>
      <div className="sa-low">
        <div className="sa-facts">
          <h3>What keeps it safe</h3>
          <p>Email codes expire on their own in Redis. Resends have a cooldown and logins are rate limited. It runs on AWS EC2 behind Nginx.</p>
          <Stickers items={["React", "TypeScript", "Express", "MongoDB", "Redis", "Zod", "Multer", "AWS EC2"]} />
        </div>
        <div className="shots">{SHOTS.map(([n, h, alt], i) => <figure key={n} className={`shot s${i + 1}`}><Pic n={n} w={1600} h={h} alt={alt} /></figure>)}</div>
      </div>
    </section>
  );
}
