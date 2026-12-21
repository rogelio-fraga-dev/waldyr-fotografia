"use client";
import Image from "next/image";
import { useRef } from "react";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { about } from "@/landing/content/site";

/** O visor da câmera procura pela foto e, quando acha, revela a cena inteira. */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 1 },
        scrollTrigger: { trigger: ".finder", start: "top 80%", end: "center 45%", scrub: true },
      })
        .fromTo(".finder", { "--t": "26%", "--r": "70%", "--b": "38%", "--l": "3%" }, { "--t": "8%", "--r": "4%", "--b": "56%", "--l": "68%" })
        .to(".finder", { "--t": "14%", "--r": "28%", "--b": "26%", "--l": "32%" })
        .to(".finder", { "--t": "0%", "--r": "0%", "--b": "0%", "--l": "0%" }, "+=0.25");
    });
  }, { scope: root });

  return (
    <section className="about wrap" id="sobre" ref={root}>
      <div className="finder">
        <Image className="finder-soft" src={about.photo} alt="" fill sizes="(max-width: 899px) 100vw, 55vw" />
        <Image className="finder-sharp" src={about.photo} alt={about.alt} fill sizes="(max-width: 899px) 100vw, 55vw" />
        <i aria-hidden="true" />
      </div>
      <div className="about-copy">
        <h2>{about.title}</h2>
        {about.text.map((text) => <p key={text}>{text}</p>)}
        <dl>
          {about.facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
