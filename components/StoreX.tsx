"use client";
import { useRef } from "react";
import { gsap, useGSAP, WIDE } from "@/lib/motion";
import { Pic } from "./Pic";
import { Head, Rise } from "./Section";

const DECK: [string, number, string, string][] = [["storex-dashboard", 878, "The day at a glance", "StoreX dashboard with sales chart and stock"], ["storex-products", 881, "Every product and its stock", "StoreX products table"], ["storex-reports", 882, "Reports straight from SQL", "StoreX sales and inventory report"]];

export function StoreX() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(WIDE, () => {
      const c = gsap.utils.toArray<HTMLElement>(".deck figure");
      c.slice(0, -1).forEach((el, i) => gsap.to(el.firstElementChild, { scale: 0.88 + i * 0.04, rotation: i ? 2 : -2.5, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: c[i + 1], start: "top bottom", end: "top 20%", scrub: true } }));
    });
  }, { scope: root });
  return (
    <section ref={root} id="storex" className="sheet t-violet">
      <Rise />
      <div className="sx">
        <Head title="StoreX" fx="roll" tools={["React", "Vite", "Express", "MySQL"]} links={[["Read the API code", "https://github.com/ammarshousha073/assignment-4-"]]}>
          Inventory and sales for a small shop. Products, suppliers and sales live in MySQL, and the reports are queries, not guesses.
        </Head>
        <div className="deck">{DECK.map(([n, h, cap, alt]) => <figure key={n}><div className="card"><Pic n={n} w={1700} h={h} alt={alt} /><figcaption>{cap}</figcaption></div></figure>)}</div>
      </div>
    </section>
  );
}
