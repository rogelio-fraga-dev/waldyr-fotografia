"use client";
import Image from "next/image";
import { useRef } from "react";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { SoundVideo } from "@/landing/components/SoundVideo";
import { plates } from "@/landing/content/site";

export function Silver() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".silver-stage", start: "top 80%", end: "top -5%", scrub: true },
      });
      // A luz atravessa as palavras e depois cada foto, como prata girando na mão.
      const light = [{ backgroundPosition: "90% 0" }, { backgroundPosition: "10% 0", ease: "none", stagger: 0.6 }] as const;
      if (matchMedia("(hover: none)").matches) gsap.fromTo("h2 span", light[0], { ...light[1], duration: 1.8, scrollTrigger: { trigger: ".silver-stage", start: "top 45%" } });
      else tl.fromTo("h2 span", light[0], { ...light[1], duration: 3 }, 0);
      gsap.utils.toArray<HTMLElement>(".plate").forEach((plate, i) => {
        const at = 0.9 + i * 0.5;
        tl.fromTo(plate, { y: "40vh", rotation: [-14, 12, -9][i] }, { y: 0, rotation: [-4, 2, 3][i], duration: 1.3, ease: "power2.out" }, at)
          .fromTo(plate.querySelector("i"), { xPercent: -100 }, { xPercent: 100, duration: 1 }, at + 0.6);
      });
    });
  }, { scope: root });

  return (
    <section className="silver" id="preto-e-prata" ref={root}>
      <div className="silver-stage">
        <div className="silver-view">
          <h2><span>Preto</span> <span>&amp; Prata</span></h2>
          <div className="plates">
            {plates.map(({ src, alt }) => (
              <figure className="plate" key={src}><Image src={src} alt={alt} fill sizes="(max-width: 760px) 50vw, 27vw" /><i /></figure>
            ))}
          </div>
        </div>
      </div>
      <div className="silver-end wrap">
        <SoundVideo src="/midia/preto-e-prata/preto-e-prata-previa.mp4" full="/midia/preto-e-prata/preto-e-prata-com-som.mp4" poster="/midia/preto-e-prata/preto-e-prata-capa.jpg" label="Preto e Prata" />
        <div>
          <blockquote><p>“Nossa pele é de prata! Ela reflete luz.”</p><footer>- Bluesman</footer></blockquote>
          <p>O trabalho que abriu as portas da fotografia para o Waldyr.</p>
          <a href="https://www.instagram.com/p/BuHIYSYBe4T/">Ver no Instagram</a>
        </div>
      </div>
    </section>
  );
}
