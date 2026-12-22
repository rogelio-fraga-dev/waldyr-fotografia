"use client";
import { useRef } from "react";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { SoundVideo } from "@/landing/components/SoundVideo";

export function Film() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // No celular, só escala: recortar um vídeo a cada quadro trava.
      if (innerWidth < 900) {
        gsap.fromTo(".film-screen", { scale: 0.82 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 35%", scrub: true } });
        return;
      }
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", end: "top top", scrub: true } })
        // Abre no mesmo ângulo da faixa diagonal até ocupar a tela.
        .fromTo(".film-screen", { clipPath: "polygon(12% 48%, 88% 30%, 88% 52%, 12% 70%)" }, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", ease: "power1.inOut", duration: 2 })
        .fromTo(".preview > video", { scale: 1.3 }, { scale: 1, ease: "none", duration: 2 }, 0)
        .fromTo(".film-copy", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.4);
    });
  }, { scope: root });

  return (
    <section className="film" id="filme" ref={root}>
      <div className="film-view">
        <div className="film-screen">
          <SoundVideo src="/midia/filme/20-de-novembro-previa.mp4" full="/midia/filme/20-de-novembro-com-som.mp4" poster="/midia/filme/filme-pista.jpg" label="20 de novembro" />
        </div>
        <div className="film-copy wrap">
          <h2>20 de novembro</h2>
          <div>
            <p>“Todo dia a gente tá na pista, todo dia a gente tem que voltar vivo e com orgulho de ser quem é.”</p>
            <p>Dedicado a todos os meus da QDY.</p>
            <a href="https://www.instagram.com/p/DCmkQ54JoZ8/">Ver o filme no Instagram</a>
          </div>
        </div>
      </div>
    </section>
  );
}
