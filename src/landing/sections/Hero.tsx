"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { contact, heroShots, whatsappLink } from "@/landing/content/site";

// Onde o flash aparece dentro da foto waldyr1.jpg (960 x 1440).
const FLASH = { x: 850 / 960, y: 975 / 1440, width: 960, height: 1440, focusY: 0.62 };

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [shot, setShot] = useState(0);

  useGSAP((_, contextSafe) => {
    const el = root.current!;
    const man = el.querySelector<HTMLElement>(".hero-man")!;
    const locate = () => {
      const { offsetWidth: w, offsetHeight: h, offsetLeft: left, offsetTop: top } = man;
      const k = Math.max(w / FLASH.width, h / FLASH.height);
      const x = (w - FLASH.width * k) / 2 + FLASH.x * FLASH.width * k;
      const y = (h - FLASH.height * k) * FLASH.focusY + FLASH.y * FLASH.height * k;
      el.style.setProperty("--fx", `${left + x}px`);
      el.style.setProperty("--fy", `${top + y}px`);
    };
    locate();
    addEventListener("resize", locate);

    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.to(".hero-copy", { yPercent: -22, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    });
    // A lanterna: segue o cursor ou, no celular, passeia sozinha.
    mm.add(`${MOTION} and (hover: hover)`, () => {
      const aim = { x: innerWidth * 0.74, y: innerHeight * 0.34 };
      const apply = () => {
        el.style.setProperty("--lx", `${aim.x}px`);
        el.style.setProperty("--ly", `${aim.y}px`);
      };
      const move = (e: PointerEvent) => {
        const box = el.getBoundingClientRect();
        gsap.to(aim, { x: e.clientX - box.left, y: e.clientY - box.top, duration: 0.5, ease: "power3", overwrite: true, onUpdate: apply });
      };
      el.addEventListener("pointermove", move);
      return () => el.removeEventListener("pointermove", move);
    });
    mm.add(`${MOTION} and (hover: none)`, () => {
      gsap.fromTo(el, { "--lx": "20vw", "--ly": "20vh" }, {
        "--lx": "85vw", "--ly": "45vh", duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" }, // fora da tela, não gasta nada
      });
    });

    let last = -Infinity;
    const fire = contextSafe!((e?: Event) => {
      if (e && (e.target as HTMLElement).closest("a")) return;
      const now = performance.now();
      if (now - last < 1100) return; // no máximo um clarão por segundo
      last = now;
      setShot((s) => (s + 1) % heroShots.length);
      if (!matchMedia(MOTION).matches) return;
      gsap.timeline()
        .fromTo(".burst", { scale: 0.1, autoAlpha: 1 }, { scale: 1, duration: 0.16, ease: "power4.out" })
        .fromTo(".hero-light", { autoAlpha: 0.75 }, { autoAlpha: 0, duration: 0.9, ease: "power2.out" }, 0.05)
        .to(".burst", { autoAlpha: 0, duration: 0.6 }, 0.2)
        .fromTo(el, { "--lr": "2200px" }, { "--lr": "230px", duration: 1.6, ease: "power2.inOut" }, 0.5);
    });
    el.addEventListener("click", fire);
    const first = matchMedia(MOTION).matches ? gsap.delayedCall(1.9, () => fire()) : null;
    return () => {
      first?.kill();
      el.removeEventListener("click", fire);
      removeEventListener("resize", locate);
    };
  }, { scope: root });

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-back" aria-hidden="true">
        {["soft", "sharp"].map((kind) => (
          <div className={kind} key={kind}>
            {heroShots.map((src, i) => (
              <Image key={src} src={src} alt="" fill sizes="70vw" loading={i === 0 ? "eager" : "lazy"} data-on={i === shot || undefined} />
            ))}
          </div>
        ))}
      </div>
      <div className="hero-edge" aria-hidden="true" />
      <div className="hero-man">
        <Image src="/midia/waldyr/waldyr1.jpg" alt="Waldyr Morais sorrindo no meio da festa, com a câmera e o flash na mão" fill preload sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
      <i className="burst" aria-hidden="true" />
      <i className="hero-light" aria-hidden="true" />
      <div className="hero-copy">
        <h1>Waldyr<br />Morais</h1>
        <p>Meu estilo é a rua, o movimento.</p>
        <div className="actions">
          <a className="gold" href={whatsappLink()}>Chamar no WhatsApp</a>
          <a className="insta" href={contact.instagram} aria-label="Instagram do Waldyr">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <button type="button">Disparar o flash</button>
        </div>
      </div>
    </section>
  );
}
