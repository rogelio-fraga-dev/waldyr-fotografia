"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LEGAL } from "@/landing/components/Legal";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { asset } from "@/shared/asset";
import { system } from "@/landing/content/site";

const ORBIT = ["casanatura4", "backstage2", "casanatura1", "backstage4", "casanatura2", "backstage1", "casanatura5", "backstage3", "casanatura3"];
const GRID = ["backstage4", "casanatura1", "backstage2", "casanatura5", "casanatura4", "backstage1"];
const START = [0, 4.6, 9.6, 14.6]; // quando cada passo começa, em segundos
const END = 20;
const STILL = [3.8, 8.8, 13.8, 18.6]; // o quadro de cada passo para quem desliga animações
const QR = { backgroundImage: `url(${asset("/midia/sistema/qr.svg")})` };

/** Demonstração do sistema de fotos, que ainda vai abrir: o caminho de uma foto, do QR code até ser sua. */
export function System() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const jump = useRef<(to: number) => void>(() => {});

  useGSAP(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".stage")!;
    const photos = gsap.utils.toArray<HTMLElement>(".orbit > div");
    const bars = gsap.utils.toArray<HTMLElement>(".steps i");
    const animate = matchMedia(MOTION).matches;
    let width = 0;
    let height = 0;

    // As fotos giram em volta do celular: passam na frente, encolhem e voltam por trás.
    const orbit = { angle: 0.5, speed: 0.4, reach: 0, fade: 0 };
    const lay = () => photos.forEach((photo, i) => {
      const a = orbit.angle + (i / photos.length) * Math.PI * 2;
      const near = Math.cos(a);
      const side = Math.sin(a);
      const x = side * width * 0.43 * orbit.reach;
      const y = (near * 0.2 + side * -0.07) * height * orbit.reach;
      const size = (0.72 + near * 0.28) * (0.35 + 0.65 * orbit.reach);
      photo.style.transform = `translate3d(${x}px, ${y}px, 0) perspective(700px) rotateY(${side * -34}deg) scale(${size})`;
      photo.style.zIndex = String(Math.round(near * 9) + (near > 0 ? 40 : 12));
      photo.style.opacity = String(orbit.fade * (0.62 + near * 0.38));
    });

    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power3.out", duration: 0.8, immediateRender: false } });
    const sync = () => {
      const now = tl.time();
      const at = START.findLastIndex((start) => now >= start);
      setStep(at);
      bars.forEach((bar, i) => { bar.style.transform = `scaleX(${i === at ? (now - START[i]) / ((START[i + 1] ?? END) - START[i]) : 0})`; });
    };
    tl.eventCallback("onUpdate", sync);

    // 1. O QR code da festa abre o rolê
    tl.set([".star", ".pix", ".blast", ".ui-gig", ".ui-pay", ".ui-done", ".lock", ".tag", ".pix-ok", ".aim"], { autoAlpha: 0 }, 0)
      .set(".ui-cam", { autoAlpha: 1 }, 0)
      .set(".ui-gig", { xPercent: 0, yPercent: 60 }, 0)
      .set(".poster", { xPercent: -150, yPercent: 40, rotation: -32, autoAlpha: 0 }, 0)
      .set(".phone", { xPercent: 130, rotation: 24, autoAlpha: 1 }, 0)
      .fromTo(orbit, { reach: 0, fade: 0, speed: 0.4 }, { fade: 0, duration: 0.01 }, 0)
      .fromTo(".poster", { xPercent: -150, yPercent: 40, rotation: -32, autoAlpha: 0 }, { xPercent: -54, yPercent: -4, rotation: -8, autoAlpha: 1 }, 0.1)
      .fromTo(".phone", { xPercent: 130, rotation: 24 }, { xPercent: 42, rotation: 5, duration: 0.9 }, 0.2)
      .fromTo(".aim", { scale: 1.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5 }, 0.9)
      .fromTo(".scan", { yPercent: -100 }, { yPercent: 0, duration: 0.75, ease: "sine.inOut", repeat: 1, yoyo: true }, 1.1)
      .to(".ui-cam", { autoAlpha: 0, duration: 0.25 }, 2.7)
      .fromTo(".ui-gig", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6 }, 2.7)
      .to(".poster", { xPercent: -290, rotation: -30, autoAlpha: 0, ease: "power2.in", duration: 0.6 }, 2.8)
      .to(".phone", { xPercent: 0, rotation: 0, ease: "power3.inOut" }, 2.9)
    // 2. As fotos saem do celular e o visor trava em uma
      .fromTo(orbit, { reach: 0, fade: 0, speed: 3.2 }, { reach: 1, fade: 1, speed: 0.5, duration: 1.7, ease: "power2.out" }, START[1])
      .fromTo(".star", { xPercent: 0, yPercent: 0, scale: 0.3, rotation: -10, autoAlpha: 0 }, { xPercent: 16, yPercent: -3, scale: 1, rotation: 4, autoAlpha: 1, ease: "back.out(1.3)", duration: 0.7 }, START[1] + 1.7)
      .to(orbit, { fade: 0.42, speed: 0.22, duration: 0.7 }, START[1] + 1.7)
      .fromTo(".mark", { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.01 }, START[1] + 1.7)
      .fromTo(".lock", { scale: 1.45, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "power4.out" }, START[1] + 2.2)
      .fromTo(".tag-pick", { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)" }, START[1] + 2.7)
    // 3. O Pix se monta sozinho e confirma
      .to(".star", { xPercent: 0, yPercent: 10, scale: 0.16, rotation: 0, autoAlpha: 0, duration: 0.5, ease: "power3.in" }, START[2])
      .to([".lock", ".tag-pick"], { autoAlpha: 0, duration: 0.2 }, START[2])
      .to(orbit, { reach: 0.2, fade: 0, speed: 2, duration: 0.7, ease: "power2.in" }, START[2])
      .to(".ui-gig", { xPercent: -30, autoAlpha: 0, duration: 0.35 }, START[2] + 0.4)
      .fromTo(".ui-pay", { xPercent: 40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.5 }, START[2] + 0.45)
      .fromTo(".phone", { xPercent: 0, rotation: 0 }, { xPercent: -34, rotation: -5, duration: 0.7, immediateRender: false }, START[2] + 0.6)
      .fromTo(".pix", { xPercent: 90, yPercent: 30, rotation: 18, autoAlpha: 0 }, { xPercent: 42, yPercent: 0, rotation: 4, autoAlpha: 1, duration: 0.7 }, START[2] + 0.6)
      .fromTo(".pix-code", { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.01 }, START[2] + 0.6)
      .fromTo(".pix-code i", {
        x: (i) => ((i % 5) - 2) * 60, y: (i) => (Math.floor(i / 5) - 2) * 60, rotation: (i) => (i % 2 ? 90 : -90), scale: 0, autoAlpha: 0,
      }, { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.6, stagger: { each: 0.03, from: "center" } }, START[2] + 0.9)
      .fromTo(".pix-ok", { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.55, ease: "back.out(2)" }, START[2] + 3)
      .to(".pix-code", { autoAlpha: 0.12, duration: 0.3 }, START[2] + 3)
      .to(".ui-pay", { autoAlpha: 0, duration: 0.2 }, START[2] + 3.2)
      .fromTo(".ui-done", { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45 }, START[2] + 3.2)
    // 4. O flash dispara e a foto sai limpa
      .to(".pix", { yPercent: -120, rotation: 16, autoAlpha: 0, ease: "power2.in", duration: 0.5 }, START[3])
      .to(".pix-ok", { autoAlpha: 0, duration: 0.2 }, START[3] + 0.4)
      .to(".phone", { xPercent: 0, rotation: 0, duration: 0.6 }, START[3])
      .fromTo(".blast", { scale: 0.1, autoAlpha: 1 }, { scale: 1, duration: 0.3, ease: "power4.out" }, START[3] + 0.6)
      .to(".blast", { autoAlpha: 0, duration: 0.9 }, START[3] + 0.8)
      .fromTo(".star", { xPercent: 0, yPercent: 6, scale: 0.2, rotation: 8, autoAlpha: 0 }, { yPercent: 0, scale: 1.24, rotation: -3, autoAlpha: 1, duration: 0.8, ease: "back.out(1.2)", immediateRender: false }, START[3] + 0.65)
      .fromTo(orbit, { reach: 0.2, fade: 0, speed: 2.6 }, { reach: 1.04, fade: 0.85, speed: 0.25, duration: 1.6, ease: "power2.out" }, START[3] + 0.8)
      .fromTo(".mark", { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 100%)", duration: 0.9, ease: "power2.inOut" }, START[3] + 1.6)
      .fromTo(".wipe", { xPercent: 0, autoAlpha: 1 }, { xPercent: 100, duration: 0.9, ease: "power2.inOut" }, START[3] + 1.6)
      .set(".wipe", { autoAlpha: 0 }, START[3] + 2.5)
      .fromTo(".tag-own", { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)" }, START[3] + 2.4)
      .to([".star", ".tag-own"], { autoAlpha: 0, scale: 0.8, duration: 0.5, ease: "power2.in" }, END - 0.6)
      .to(orbit, { fade: 0, reach: 1.3, duration: 0.5, ease: "power2.in" }, END - 0.6)
      .set({}, {}, END);

    const measure = new ResizeObserver(() => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      lay();
    });
    measure.observe(stage);

    if (!animate) {
      jump.current = (to) => { tl.pause(STILL[to]); lay(); setStep(to); };
      jump.current(1);
      return () => measure.disconnect();
    }

    // Só roda quando está na tela.
    const turn = (_: number, delta: number) => {
      orbit.angle += (Math.min(delta, 50) / 1000) * orbit.speed;
      if (orbit.fade > 0) lay();
    };
    const watcher = new IntersectionObserver((seen) => {
      const entry = seen.at(-1)!; // os avisos podem vir juntos: vale o mais novo
      gsap.ticker.remove(turn);
      tl.paused(!entry.isIntersecting);
      if (entry.isIntersecting) gsap.ticker.add(turn);
    }, { threshold: 0.2 });
    watcher.observe(stage);
    jump.current = (to) => { tl.play(START[to] + 0.01); };
    return () => {
      measure.disconnect();
      watcher.disconnect();
      gsap.ticker.remove(turn);
    };
  }, { scope: root });

  // As fotos do palco já estão prontas quando a pessoa chega nele.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setNear(true); }, { rootMargin: "120% 0px" });
    watcher.observe(root.current!);
    return () => watcher.disconnect();
  }, []);
  const load = near ? "eager" : "lazy";

  return (
    <section className="system" id="sistema" ref={root}>
      <div className="wrap">
        <div className="system-head">
          <span className="soon">Em breve</span>
          <h2>{system.title}</h2>
          <p>{system.text}</p>
        </div>

        <div className="stage" aria-hidden="true">
          <div className="orbit">
            {ORBIT.map((file) => <div key={file}><Image src={`/midia/projetos/${file}.jpg`} alt="" fill sizes="200px" loading={load} /></div>)}
          </div>
          <div className="poster">
            <div className="qr" style={QR}><i className="aim" /><div className="scan-box"><i className="scan" /></div></div>
            <b>Ache sua foto</b>
          </div>
          <div className="phone">
            <div className="screen">
              <div className="ui ui-cam"><div className="qr" style={QR} /><p>Lendo o QR code</p></div>
              <div className="ui ui-gig">
                <div className="cover"><Image src="/midia/projetos/casanatura5.jpg" alt="" fill sizes="320px" loading={load} /><span>No ar</span><b>Rolê de sábado</b></div>
                <div className="hours"><span>22h</span><span>23h</span><span>0h</span><span>1h</span></div>
                <div className="grid">{GRID.map((file) => <div key={file}><Image src={`/midia/projetos/${file}.jpg`} alt="" fill sizes="100px" loading={load} /></div>)}</div>
              </div>
              <div className="ui ui-pay">
                <strong>Sua escolha</strong>
                <div className="line"><div><Image src="/midia/waldyr/waldyr3.jpg" alt="" fill sizes="100px" loading={load} /></div><span>1 foto<br />Rolê de sábado</span></div>
                <div className="line"><span>Pix</span></div>
                <div className="line dim"><span>Cartão</span></div>
                <em>Pagar</em>
              </div>
              <div className="ui ui-done"><i /><strong>Pago</strong><p>Sua foto está liberada</p></div>
            </div>
          </div>
          <div className="pix">
            <b>Pix</b>
            <div className="pix-code">
              {Array.from({ length: 25 }, (_, i) => <i key={i} style={{ ...QR, backgroundPosition: `${(i % 5) * 25}% ${Math.floor(i / 5) * 25}%` }} />)}
            </div>
            <span className="pix-ok" />
          </div>
          <i className="blast" />
          <div className="star">
            <div className="star-photo">
              <Image src="/midia/waldyr/waldyr3.jpg" alt="" fill sizes="(max-width: 899px) 60vw, 420px" loading={load} />
              <span className="mark">WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS</span>
              <i className="wipe" />
            </div>
            <i className="lock" />
            <span className="tag tag-pick">Quero essa</span>
            <span className="tag tag-own">Original, sem marca</span>
          </div>
        </div>

        <ol className="steps">
          {system.steps.map(({ name, text }, i) => (
            <li key={name}>
              <button type="button" aria-pressed={i === step} onClick={() => jump.current(i)}>
                <strong>{name}</strong><span>{text}</span><i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>

        <ul className="system-extras">
          {system.extras.map(({ name, text }) => <li key={name}><strong>{name}</strong> {text}</li>)}
        </ul>

        <div className="system-rules">
          <p><strong>{system.rules.name}</strong> {system.rules.text}</p>
          <nav aria-label="Regras do sistema">{LEGAL.map(([href, name]) => <a key={href} href={href}>{name}</a>)}</nav>
        </div>
      </div>
    </section>
  );
}
