"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/shared/asset";
import { MOTION } from "@/landing/lib/motion";

const LOUD = "video-com-som"; // avisa os outros vídeos para ficarem mudos

/** Vídeo que roda sozinho e mudo. O toque liga ou tira o som ali mesmo, sem abrir outra tela. */
export function SoundVideo({ src, full, poster, label }: { src: string; full: string; poster: string; label: string }) {
  const loop = useRef<HTMLVideoElement>(null); // trecho curto e leve, sem som
  const film = useRef<HTMLVideoElement>(null); // vídeo inteiro, só baixa quando pedem o som
  const [loud, setLoud] = useState(false);
  const [ready, setReady] = useState(false); // o vídeo inteiro já está na tela

  useEffect(() => {
    const short = loop.current!;
    const long = film.current!;
    const auto = matchMedia(MOTION).matches;
    const quiet = () => { long.muted = true; setLoud(false); };
    const watcher = new IntersectionObserver((seen) => {
      const entry = seen.at(-1)!; // os avisos podem vir juntos: vale o mais novo
      const current = long.dataset.on ? long : short;
      if (!entry.isIntersecting) { quiet(); current.pause(); return; } // saiu da tela: para e volta mudo
      if (auto) current.play().catch(() => {});
    });
    watcher.observe(short);
    const other = (e: Event) => { if ((e as CustomEvent).detail !== long) quiet(); };
    addEventListener(LOUD, other);
    return () => { watcher.disconnect(); removeEventListener(LOUD, other); };
  }, []);

  const toggle = () => {
    const long = film.current!;
    if (loud) { long.muted = true; setLoud(false); return; }
    dispatchEvent(new CustomEvent(LOUD, { detail: long }));
    long.muted = false;
    long.play().then(() => {
      long.dataset.on = "1";
      setReady(true);
      loop.current!.pause();
    }).catch(() => { long.muted = true; setLoud(false); });
    setLoud(true);
  };

  return (
    <div className="preview" data-loud={loud || undefined}>
      <video ref={loop} src={asset(src)} poster={asset(poster)} muted loop playsInline preload="metadata" aria-hidden="true" />
      <video ref={film} className="full" src={asset(full)} data-ready={ready || undefined} loop playsInline preload="none" aria-hidden="true" />
      <button type="button" className="sound" onClick={toggle} aria-pressed={loud} aria-label={`Som do vídeo ${label}`}>
        <span>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
            {loud ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
          </svg>
          {loud ? "Tirar o som" : "Ver com som"}
        </span>
      </button>
    </div>
  );
}
