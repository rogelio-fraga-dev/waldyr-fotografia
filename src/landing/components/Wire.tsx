"use client";
import { useEffect, useRef } from "react";
import { beat } from "@/landing/lib/sound";
import { MOTION, gsap } from "@/landing/lib/motion";

const STEP = 12; // distância entre os pontos da corda, em px
const GAP = 150; // distância entre as farpas, em px
const HEIGHT = 110; // altura do desenho, com folga para a vibração

/** Arame farpado vivo: corre, gira e vibra com o cursor e com o scroll. */
export function Wire({ speed = 30, tilt = 0 }: { speed?: number; tilt?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const c = el.getContext("2d");
    if (!c) return;
    const animate = matchMedia(MOTION).matches;
    let width = 0;
    let y = new Float32Array(0);
    let v = new Float32Array(0);
    let travel = 0;
    let spin = 0.6;

    const at = (x: number) => {
      const i = Math.max(0, Math.min(y.length - 2, Math.floor(x / STEP)));
      const t = Math.max(0, Math.min(1, x / STEP - i));
      return y[i] + (y[i + 1] - y[i]) * t;
    };

    const draw = () => {
      c.clearRect(0, 0, width, HEIGHT);
      c.save();
      c.translate(0, HEIGHT / 2);
      c.lineCap = "round";
      c.lineWidth = 2;
      // Dois fios trançados
      for (const side of [0, Math.PI]) {
        c.strokeStyle = side ? "#8f8f8f" : "#d2d2d2";
        c.beginPath();
        for (let x = 0; x <= width + 6; x += 6) c.lineTo(x, at(x) + 2.4 * Math.sin((x - travel) / 13 + spin + side));
        c.stroke();
      }
      // Farpas girando em volta do fio
      for (let x = (((travel % GAP) + GAP) % GAP) - GAP; x < width + GAP; x += GAP) {
        const slope = Math.atan2(at(x + 14) - at(x - 14), 28);
        c.save();
        c.translate(x, at(x));
        c.rotate(slope);
        for (const [dx, turn] of [[-10, 0], [10, 1.35]]) {
          const reach = 17 * Math.cos(spin + turn);
          const near = Math.sin(spin + turn);
          c.strokeStyle = near > 0 ? "#f4f4f4" : "#8a8a8a";
          c.lineWidth = 2 + near * 0.6;
          c.beginPath();
          c.moveTo(dx - 5, -reach);
          c.lineTo(dx + 5, reach);
          c.stroke();
        }
        c.lineWidth = 2.2;
        c.strokeStyle = "#dedede";
        for (let i = -1.5; i <= 1.5; i++) {
          c.beginPath();
          c.moveTo(i * 5 - 2, -6);
          c.lineTo(i * 5 + 2, 6);
          c.stroke();
        }
        c.restore();
      }
      c.restore();
    };

    const resize = () => {
      width = el.offsetWidth;
      const density = Math.min(devicePixelRatio, 2);
      el.width = width * density;
      el.height = HEIGHT * density;
      c.setTransform(density, 0, 0, density, 0, 0);
      const count = Math.ceil(width / STEP) + 2;
      y = new Float32Array(count);
      v = new Float32Array(count);
      draw();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    if (!animate) return () => sizes.disconnect();

    const pluck = (x: number, force: number) => {
      const center = x / STEP;
      for (let i = Math.max(1, Math.floor(center - 9)); i < Math.min(y.length - 1, center + 9); i++) {
        v[i] += force * Math.exp(-(((i - center) / 3.5) ** 2));
      }
    };

    // Encostar o cursor (ou o dedo) empurra o arame.
    const angle = (-tilt * Math.PI) / 180;
    let before: number | null = null;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const px = dx * Math.cos(angle) - dy * Math.sin(angle) + width / 2;
      const py = dx * Math.sin(angle) + dy * Math.cos(angle);
      if (before !== null && (Math.abs(py) < 16 || before * py < 0)) {
        pluck(px, gsap.utils.clamp(-7, 7, (py - before) * 0.35));
      }
      before = py;
    };

    let lastScroll = scrollY;
    const tick = (_: number, delta: number) => {
      const dt = Math.min(delta, 40) / 1000;
      const scrolled = scrollY - lastScroll;
      lastScroll = scrollY;
      if (Math.abs(scrolled) > 3) pluck(Math.random() * width, gsap.utils.clamp(-5, 5, scrolled * 0.12));
      // A batida da música bate no arame
      const { hit } = beat();
      if (hit > 0.07) pluck(Math.random() * width, (Math.random() < 0.5 ? -1 : 1) * Math.min(4.5, hit * 22));
      travel += speed * dt + scrolled * Math.sign(speed) * 0.35;
      spin += dt * 1.5 + scrolled * 0.006;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 1; i < y.length - 1; i++) v[i] = (v[i] + (y[i - 1] + y[i + 1] - 2 * y[i]) * 0.3 - y[i] * 0.012) * 0.982;
        for (let i = 1; i < y.length - 1; i++) y[i] = gsap.utils.clamp(-34, 34, y[i] + v[i]);
      }
      draw();
    };

    // Só gasta processamento quando está na tela.
    const watcher = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      removeEventListener("pointermove", move);
      if (!entry.isIntersecting) return;
      lastScroll = scrollY;
      before = null;
      gsap.ticker.add(tick);
      addEventListener("pointermove", move, { passive: true });
    });
    watcher.observe(el);

    return () => {
      sizes.disconnect();
      watcher.disconnect();
      gsap.ticker.remove(tick);
      removeEventListener("pointermove", move);
    };
  }, [speed, tilt]);

  return <i className="wire" aria-hidden="true"><canvas ref={canvas} /></i>;
}
