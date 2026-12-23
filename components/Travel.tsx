"use client";
import { useRef } from "react";
import { Plane } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger, WIDE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Head, Rise } from "./Section";

const STOPS: [string, string][] = [["login", "Sign in"], ["dashboard", "Dashboard"], ["trips", "Trips"], ["clients", "Clients"], ["bookings", "Bookings"], ["payments", "Payments"], ["reports", "Reports"], ["users", "Users"]];

export function Travel() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(WIDE, () => {
      const t = root.current!.querySelector<HTMLElement>(".track")!, path = root.current!.querySelector<SVGPathElement>("#route")!;
      const lay = () => {
        const head = t.querySelector<HTMLElement>(".head")!, X = head.offsetLeft + head.offsetWidth;
        const W = t.scrollWidth - X, H = t.clientHeight, n = 11;
        let d = `M${X},${H * 0.86}`;
        for (let i = 0; i < n; i++) { const a = X + (W / n) * i, b = X + (W / n) * (i + 1), y0 = H * (i % 2 ? 0.14 : 0.86), y1 = H * (i % 2 ? 0.86 : 0.14); d += ` C${a + W / n / 2},${y0} ${b - W / n / 2},${y1} ${b},${y1}`; }
        path.setAttribute("d", d);
      };
      lay(); ScrollTrigger.addEventListener("refreshInit", lay);
      const far = () => t.scrollWidth - window.innerWidth;
      const st = { trigger: ".tv-pin", start: "top top", end: () => `+=${far()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true };
      const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: "none", duration: 1 } });
      tl.to(t, { x: () => -far() }, 0).fromTo(".plane", { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: 45, start: 0, end: 0.06 } }, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: 45, start: 0.06, end: 0.97 }, immediateRender: false }, 0);
      gsap.utils.toArray<HTMLElement>(".stop").forEach((s, i) => gsap.fromTo(s, { rotation: i % 2 ? 9 : -9 }, { rotation: i % 2 ? -3 : 3, ease: "none", scrollTrigger: { trigger: s, containerAnimation: tl as unknown as gsap.core.Animation, start: "left right", end: "right left", scrub: true } }));
      return () => ScrollTrigger.removeEventListener("refreshInit", lay);
    });
  }, { scope: root });
  return (
    <section ref={root} id="travel" className="sheet t-teal">
      <Rise />
      <div className="tv-pin">
        <div className="track" tabIndex={0} role="group" aria-label="Screens of the travel agency system">
          <svg className="route" aria-hidden="true"><path id="route" /></svg>
          <span className="plane" aria-hidden="true"><Plane strokeWidth={1.6} /></span>
          <Head title="Travel Agency" fx="skid" tools={["C#", ".NET 8", "WinForms", "SQL Server", "TCP sockets"]} links={[["Read the code", "https://github.com/ammarshousha073/CS312-Travel-Agency-Management-System"]]}>
            A Windows desktop system for trips, bookings and payments. Several reception desks book over the network and see seats change live.
          </Head>
          {STOPS.map(([n, cap], i) => <figure key={n} className={`stop ${i % 2 ? "low" : ""}`}><Pic n={`travel-${n}`} w={i ? 1278 : 998} h={i ? 768 : 668} alt={`Travel agency system, ${cap.toLowerCase()} screen`} /><figcaption>{cap}</figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}
