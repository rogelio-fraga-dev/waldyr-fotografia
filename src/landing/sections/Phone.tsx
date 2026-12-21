"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MOTION } from "@/landing/lib/motion";
import { steps } from "@/landing/content/site";

const TILES = ["waldyr/waldyr3.jpg", "waldyr/waldyr2.jpg", "filme/filme-som.jpg", "filme/filme-rua.jpg", "filme/filme-corrente.jpg", "filme/filme-pista.jpg"];
const BAR = ["Rolê de sábado", "Quero essa", "Pagando", "Baixar original"];

/** Só uma demonstração do app de fotos, que ainda não existe. */
export function Phone() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!matchMedia(MOTION).matches) return;
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    watcher.observe(root.current!);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || touched) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % steps.length), 3200);
    return () => clearTimeout(timer);
  }, [visible, touched, step]);

  return (
    <section className="system" id="sistema" ref={root}>
      <div className="wrap">
        <div className="phone" data-step={step} aria-hidden="true">
          <div className="screen">
            <div className="tiles">
              {TILES.map((file) => <div key={file}><Image src={`/midia/${file}`} alt="" fill sizes="160px" /></div>)}
            </div>
            <div className="pick">
              <Image src="/midia/waldyr/waldyr3.jpg" alt="" fill sizes="640px" />
              <span>WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS WALDYR MORAIS</span>
            </div>
            <div className="pay"><b>Pix</b><i /><span>Esperando o pagamento</span></div>
            <div className="bar">{BAR[step]}</div>
          </div>
        </div>
        <div className="system-copy">
          <h2>Foi no rolê? Sua foto vai estar aqui.</h2>
          <p>Em breve, pelo botão Entrar.</p>
          <ol>
            {steps.map(({ name, text }, i) => (
              <li key={name}>
                <button type="button" aria-pressed={i === step} onClick={() => { setTouched(true); setStep(i); }}>
                  <strong>{name}</strong><span>{text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
