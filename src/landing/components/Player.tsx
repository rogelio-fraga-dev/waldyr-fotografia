"use client";
import { useEffect, useRef, useState } from "react";
import { VIDEO_CLOSE, VIDEO_OPEN, beat, pause, play } from "@/landing/lib/sound";

const KEY = "som-pausado";

/** A música começa no primeiro toque do visitante. Quem pausa não ouve de novo sem pedir. */
export function Player() {
  const root = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(false);

  const start = () => play().then(() => setOn(true)).catch(() => setOn(false));

  useEffect(() => {
    if (localStorage.getItem(KEY)) return;
    const stop = () => {
      removeEventListener("click", first);
      removeEventListener("keydown", first);
    };
    const first = (e: Event) => {
      const target = e.target as HTMLElement;
      if (root.current!.contains(target)) return stop(); // o próprio botão decide
      if (target.closest?.(".preview")) return; // foi ver um vídeo, que tem som próprio
      if (target.closest?.('a[href^="http"], a[href^="mailto"]')) return; // está saindo do site
      if (e instanceof KeyboardEvent && ["Tab", "Escape", "Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
      stop();
      start();
    };
    addEventListener("click", first);
    addEventListener("keydown", first);
    return stop;
  }, []);

  useEffect(() => {
    if (!on) return;
    // Trocar de aba pausa; voltar continua.
    let waiting = false;
    const resume = () => { if (!waiting && !document.hidden) play().catch(() => setOn(false)); };
    const away = () => { if (document.hidden) pause(); else resume(); };
    const opened = () => { waiting = true; pause(); };
    const closed = () => { waiting = false; resume(); };
    addEventListener(VIDEO_OPEN, opened);
    addEventListener(VIDEO_CLOSE, closed);
    document.addEventListener("visibilitychange", away);
    let frame = 0;
    const paint = () => {
      root.current!.style.setProperty("--beat", beat().level.toFixed(2));
      frame = requestAnimationFrame(paint);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) paint();
    return () => {
      document.removeEventListener("visibilitychange", away);
      removeEventListener(VIDEO_OPEN, opened);
      removeEventListener(VIDEO_CLOSE, closed);
      cancelAnimationFrame(frame);
    };
  }, [on]);

  const toggle = () => {
    if (on) {
      pause();
      setOn(false);
      localStorage.setItem(KEY, "1");
    } else {
      localStorage.removeItem(KEY);
      start();
    }
  };

  return (
    <button type="button" className="player" ref={root} data-on={on || undefined} onClick={toggle}
      aria-label={on ? "Pausar a música do Waldyr" : "Tocar a música do Waldyr"}>
      <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="player-text">{on ? "Pausar som" : "Tocar som"}</span>
      <span className="player-icon" aria-hidden="true" />
    </button>
  );
}
