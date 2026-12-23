"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { gsap, useGSAP, MOVE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Head, Rise } from "./Section";

const TABS: [string, string, string][] = [["schedule", "Schedule", "Weekly classes, instructors and capacity."], ["payments", "Payments", "Memberships paid, with a receipt for each."], ["admin", "Admin panel", "Staff accounts, roles and the activity log."], ["settings", "Settings", "Club details, themes and notifications."]];

export function Club() {
  const root = useRef<HTMLElement>(null), [i, set] = useState(0), last = useRef(0);
  useGSAP(() => {
    if (last.current === i) return;
    const down = i > last.current; last.current = i;
    if (window.matchMedia(MOVE).matches) gsap.fromTo(`.pane-${i}`, { clipPath: down ? "inset(100% 0 0 0 round 24px)" : "inset(0 0 100% 0 round 24px)", yPercent: down ? 12 : -12 }, { clipPath: "inset(0% 0 0% 0 round 24px)", yPercent: 0, duration: 0.75, ease: "expo.out", clearProps: "all" });
  }, { scope: root, dependencies: [i] });
  useGSAP(() => {
    gsap.matchMedia().add(MOVE, () => { gsap.from(".cl-screen", { rotationY: -38, xPercent: 24, scale: 0.8, transformOrigin: "100% 50%", ease: "none", scrollTrigger: { trigger: ".cl", start: "top bottom", end: "top 25%", scrub: 0.5 } }); });
  }, { scope: root });
  const key = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault(); const n = (i + d + TABS.length) % TABS.length; set(n);
    root.current!.querySelector<HTMLElement>(`#tab-${n}`)!.focus();
  };
  return (
    <section ref={root} id="club" className="sheet t-royal">
      <Rise />
      <Head title="Club Management" fx="drop" tools={["C#", "Windows Forms", "SQL Server"]}>
        The front desk of a sports club: members, renewals, bookings and payments in one window.
      </Head>
      <div className="cl">
        <div className="cl-tabs" role="tablist" aria-orientation="vertical" aria-label="Club system screens" onKeyDown={key}>
          {TABS.map(([n, t, d], k) => <button key={n} id={`tab-${k}`} type="button" role="tab" aria-selected={k === i} aria-controls="club-pane" tabIndex={k === i ? 0 : -1} onClick={() => set(k)}><b>{t}</b><span>{d}</span></button>)}
        </div>
        <div className="cl-screen" role="tabpanel" id="club-pane" aria-labelledby={`tab-${i}`}>{TABS.map(([n, t], k) => <div key={n} className={`pane pane-${k} ${k === i ? "on" : ""}`} aria-hidden={k !== i}><Pic n={`club-${n}`} w={1257} h={790} alt={`Club system, ${t.toLowerCase()}`} /></div>)}</div>
      </div>
    </section>
  );
}
