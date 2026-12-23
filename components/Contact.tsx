"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOVE } from "@/lib/motion";
import { CV, EMAIL, GITHUB, LINKEDIN, PHONE, WHATSAPP } from "@/lib/data";
import { Pic } from "./Pic";
import { Rise, Title } from "./Section";

const LINKS: [string, string, string][] = [["WhatsApp", PHONE, WHATSAPP], ["LinkedIn", "in/am212", LINKEDIN], ["GitHub", "ammarshousha073", GITHUB]];

export function Contact() {
  const root = useRef<HTMLElement>(null), [copied, set] = useState(false);
  useGSAP(() => {
    gsap.matchMedia().add(MOVE, () => {
      gsap.fromTo(".ct-ar", { "--w": 100, xPercent: 12 }, { "--w": 900, xPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom bottom", scrub: 0.6 } });
      gsap.from(".ct-me", { yPercent: 55, rotation: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.6 } });
      gsap.from(".ct-links > *", { xPercent: -30, opacity: 0, stagger: 0.09, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: ".ct-links", start: "top 85%" } });
    });
  }, { scope: root });
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); set(true); setTimeout(() => set(false), 2200); } catch { window.location.href = `mailto:${EMAIL}`; } };
  return (
    <footer ref={root} id="contact" className="sheet g-leaf">
      <Rise />
      <span className="ct-ar" lang="ar" dir="rtl" aria-hidden="true">عمار شوشة</span>
      <div className="ct">
        <Title fx="drop">Hiring a junior backend developer?</Title>
        <div className="ct-links">
          <div className="ct-mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><button type="button" className="btn line" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button></div>
          {LINKS.map(([t, s, h]) => <a key={t} className="ct-row" href={h} target="_blank" rel="noreferrer"><b>{t}</b><span>{s}</span></a>)}
          <a className="btn solid" href={CV} download>Download CV</a>
        </div>
        <p className="ct-end">Ammar Mohammed Shousha, 6th of October, Cairo. I speak Arabic and English.</p>
      </div>
      <div className="ct-me"><Pic n="me-campus-s" w={1039} h={1772} alt="Ammar Shousha in a navy sweater, hands in his pockets" /></div>
    </footer>
  );
}
