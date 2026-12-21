"use client";
import Image from "next/image";
import { useRef } from "react";
import { Wire } from "@/landing/components/Wire";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "@/landing/lib/motion";
import { stripShots } from "@/landing/content/site";

export function Strip() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const loop = gsap.to(".strip-track", { xPercent: -50, duration: 48, ease: "none", repeat: -1 });
      const skew = gsap.quickTo(".strip-track", "skewX", { duration: 0.5, ease: "power3" });
      const rest = gsap.delayedCall(0.18, () => skew(0)).pause();
      // Quanto mais rápido o scroll, mais a faixa corre e entorta.
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        onToggle: ({ isActive }) => { loop.paused(!isActive); },
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-2600, 2600, self.getVelocity());
          skew(v / -130);
          rest.restart(true);
          gsap.killTweensOf(loop);
          loop.timeScale(1 + Math.abs(v) / 260);
          gsap.to(loop, { timeScale: 1, duration: 1.4 });
        },
      });
      loop.paused(!trigger.isActive);
    });
  }, { scope: root });

  return (
    <section className="strip" ref={root} aria-label="Trabalhos">
      <div className="strip-band">
        <Wire speed={46} tilt={-7} />
        <div className="strip-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {stripShots.map(({ src, alt, ratio }) => (
                <li key={src} style={{ aspectRatio: ratio }}>
                  <Image src={src} alt={copy ? "" : alt} fill sizes={`max(${Math.round(150 * ratio)}px, ${Math.round(17 * ratio)}vw)`} />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <Wire speed={-46} tilt={-7} />
      </div>
    </section>
  );
}
