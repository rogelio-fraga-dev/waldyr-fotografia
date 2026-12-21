"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { MOTION } from "./motion";

/** Prévia sem som. Toca só quando está na tela e pode ser pausada. */
export function PreviewVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setWanted(matchMedia(MOTION).matches);
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    watcher.observe(video.current!);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (wanted && visible) video.current!.play().catch(() => {});
    else video.current!.pause();
  }, [wanted, visible]);

  return (
    <div className="preview">
      <video ref={video} src={asset(src)} poster={asset(poster)} muted loop playsInline preload="metadata" aria-label={label} />
      <button type="button" onClick={() => setWanted((w) => !w)} aria-label={`${wanted ? "Pausar" : "Tocar"} ${label}`}>
        {wanted ? "Pausar" : "Tocar"}
      </button>
    </div>
  );
}
