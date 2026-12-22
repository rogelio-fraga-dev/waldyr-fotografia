"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "@/landing/lib/motion";
import { services, whatsappLink } from "@/landing/content/site";

export function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".service").forEach((row, i, rows) => {
      // O último continua aceso até sair da tela.
      ScrollTrigger.create({ trigger: row, start: "top 62%", end: i === rows.length - 1 ? "bottom top" : "bottom 62%", onToggle: (s) => { if (s.isActive) setActive(i); } });
    });
  }, { scope: root });

  // As duas metades do título se encontram conforme a seção chega.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const scrollTrigger = { trigger: root.current, start: "top 95%", end: "top 15%", scrub: true };
      gsap.fromTo("h2 span:first-child", { xPercent: -70 }, { xPercent: 0, ease: "power2.out", scrollTrigger });
      gsap.fromTo("h2 span:last-child", { xPercent: 70 }, { xPercent: 0, ease: "power2.out", scrollTrigger: { ...scrollTrigger } });
    });
  }, { scope: root });

  // Cada troca de foto entra estourada e assenta, como um disparo.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(".service-frame img[data-on]", { filter: "brightness(2.6) contrast(.7)", scale: 1.08 }, { filter: "brightness(1) contrast(1)", scale: 1, duration: 0.6, ease: "power2.out" });
    });
  }, { scope: root, dependencies: [active] });

  return (
    <section className="services wrap" id="servicos" ref={root}>
      <h2><span>O que</span> <span>eu faço</span></h2>
      <div className="service-frame" aria-hidden="true"><div>
        {services.map(({ src, name }, i) => (
          <Image key={name} src={src} alt="" fill sizes="(max-width: 760px) 100vw, 40vw" data-on={i === active || undefined} />
        ))}
      </div></div>
      <div className="service-list">
        {services.map(({ name, text, detail, audience, src }, i) => (
          <a key={name} className="service" data-on={i === active || undefined}
            href={whatsappLink(name.toLowerCase())}
            onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <span className="service-photo" aria-hidden="true"><Image src={src} alt="" fill sizes="(max-width: 899px) 100vw, 1px" /></span>
            <h3>{name}</h3>
            <p className="service-lead">{text}</p>
            <p>{detail}</p>
            <p className="service-for"><span>Para quem</span> {audience}</p>
            <b>Trocar uma ideia</b>
          </a>
        ))}
      </div>
    </section>
  );
}
