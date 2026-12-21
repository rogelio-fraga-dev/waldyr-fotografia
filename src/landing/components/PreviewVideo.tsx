"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/shared/asset";
import { MOTION } from "@/landing/lib/motion";
import { VIDEO_CLOSE, VIDEO_OPEN } from "@/landing/lib/sound";

/** Prévia sem som na página. Um toque abre o vídeo com som e controles. */
export function PreviewVideo({ src, full, poster, label }: { src: string; full: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setWanted(matchMedia(MOTION).matches);
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    watcher.observe(video.current!);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (wanted && visible && !open) video.current!.play().catch(() => {});
    else video.current!.pause();
  }, [wanted, visible, open]);

  const watch = () => {
    setOpen(true);
    dispatchEvent(new Event(VIDEO_OPEN));
    viewer.current!.showModal();
    player.current!.play().catch(() => {}); // se o navegador barrar, os controles ficam na tela
  };
  const closed = () => {
    player.current!.pause();
    setOpen(false);
    dispatchEvent(new Event(VIDEO_CLOSE));
  };

  return (
    <div className="preview">
      <video ref={video} src={asset(src)} poster={asset(poster)} muted loop playsInline preload="metadata" aria-hidden="true" />
      <button type="button" className="watch" onClick={watch} aria-label={`Assistir com som: ${label}`}><span>Assistir com som</span></button>
      <button type="button" className="hold" onClick={() => setWanted((w) => !w)} aria-label={`${wanted ? "Pausar" : "Tocar"} a prévia: ${label}`}>
        {wanted ? "Pausar" : "Tocar"}
      </button>
      <dialog className="video-viewer" ref={viewer} onClose={closed} aria-label={label}
        onClick={(e) => { if (e.target === e.currentTarget) viewer.current!.close(); }}>
        <button type="button" onClick={() => viewer.current!.close()}>Fechar</button>
        <video ref={player} src={asset(full)} poster={asset(poster)} controls playsInline preload="none" />
      </dialog>
    </div>
  );
}
