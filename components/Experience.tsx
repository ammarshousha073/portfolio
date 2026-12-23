"use client";
import { useRef } from "react";
import { gsap, useGSAP, throwable, MOVE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Rise, Title } from "./Section";

const ROWS: [string, string, string][] = [
  ["IT Administrator", "Medical Center", "Runs Microsoft 365 accounts and permissions, and fixes what breaks on Windows."],
  ["Oracle APEX intern", "EspertiCasa Solutions", "Built database-driven features with APEX, SQL and PL/SQL."],
  ["Backend diploma, 120 hours", "Route IT Training Center", "REST APIs, data modelling and JWT with Node.js and NestJS."],
  ["Cloud computing, 70 hours", "NTI and Huawei, 2025", "Networking, virtualization and cloud services. Final score 85%."],
  ["Branch Leader", "Resala Charity", "Led volunteer teams and medical convoys."],
  ["HR Partner", "GDG On Campus, 2024 to 2025", "Served the developer community at MUST."],
  ["Bachelor of Information Technology", "MUST, graduating 2027", "Misr University for Science and Technology."],
];

export function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const d = throwable(".cert", root.current);
    gsap.matchMedia().add(MOVE, () => {
      gsap.utils.toArray<HTMLElement>(".xp li").forEach((r, i) => gsap.from(r, { xPercent: i % 2 ? 14 : -14, rotation: i % 2 ? 2 : -2, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "top 70%", scrub: 0.5 } }));
      gsap.from(".xp-me", { yPercent: 22, ease: "none", scrollTrigger: { trigger: ".xp-side", start: "top bottom", end: "top 10%", scrub: true } });
      gsap.from(".cert", { scale: 0.2, rotation: (i) => (i ? 60 : -60), stagger: 0.15, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: { trigger: ".xp-side", start: "top 55%" } });
    });
    return () => d.forEach((x) => x.kill());
  }, { scope: root });
  return (
    <section ref={root} id="experience" className="sheet g-peach">
      <Rise />
      <Title fx="skid">Work, study and people</Title>
      <div className="xp-grid">
        <ol className="xp">{ROWS.map(([t, w, d]) => <li key={t}><h3>{t}</h3><p className="where">{w}</p><p>{d}</p></li>)}</ol>
        <div className="xp-side">
          <div className="xp-me"><Pic n="me-hall-s" w={796} h={1913} alt="Ammar Shousha smiling in a grey three-piece suit" /></div>
          <figure className="cert c1"><Pic n="cert-nti" w={1200} h={849} alt="NTI certificate for cloud computing, 70 hours, score 85%" /></figure>
          <figure className="cert c2"><Pic n="cert-gdg" w={1200} h={849} alt="GDG On Campus certificate of appreciation, HR Partner 2024 to 2025" /></figure>
        </div>
      </div>
    </section>
  );
}
