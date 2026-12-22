"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Wire } from "@/landing/components/Wire";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { projects, type Project } from "@/landing/content/projects";

const ALL = projects.flatMap((project) => project.photos.map((photo) => ({ ...photo, project: project.name })));

/** Fileira de fotos penduradas. Anda de lado com as setas no computador e com o dedo no celular. */
function HangRow({ project, first, onOpen }: { project: Project; first: number; onOpen: (at: number) => void }) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  // As setas somem quando não há mais foto daquele lado.
  useEffect(() => {
    const el = row.current!;
    const check = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEdge((old) => (old.start === start && old.end === end ? old : { start, end }));
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    const sizes = new ResizeObserver(check);
    sizes.observe(el);
    return () => { el.removeEventListener("scroll", check); sizes.disconnect(); };
  }, []);

  useGSAP(() => {
    const el = row.current!;
    const photos = el.querySelectorAll<HTMLElement>(".hang");
    const mm = gsap.matchMedia();
    // No computador as fotos inclinam com a velocidade e depois assentam.
    mm.add(`${MOTION} and (min-width: 900px)`, () => {
      const rest = gsap.delayedCall(0.1, () => {
        gsap.to(photos, { rotation: 0, duration: 2, ease: "elastic.out(1, 0.28)", stagger: 0.015, overwrite: true });
      }).pause();
      let last = el.scrollLeft;
      const swing = () => {
        const lean = gsap.utils.clamp(-3.5, 3.5, (el.scrollLeft - last) / 9);
        last = el.scrollLeft;
        gsap.to(photos, { rotation: lean, duration: 0.3, ease: "power2.out", overwrite: true });
        rest.restart(true);
      };
      el.addEventListener("scroll", swing, { passive: true });
      return () => el.removeEventListener("scroll", swing);
    });
    // Balançam quando entram na tela.
    mm.add(MOTION, () => {
      gsap.fromTo(photos, { rotation: innerWidth < 900 ? 9 : 3.5 },
        { rotation: 0, duration: 2.4, ease: "elastic.out(1, 0.28)", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 80%" } });
    });
  }, { scope: row });

  const slide = (side: number) => row.current!.scrollBy({ left: side * innerWidth * 0.62, behavior: matchMedia(MOTION).matches ? "smooth" : "auto" });

  return (
    <div className="hang-box">
      <ul className="hang-row" ref={row}>
        {project.photos.map((photo, i) => (
          <li className="hang" key={photo.src} style={{ "--ratio": photo.w / photo.h } as React.CSSProperties}>
            <button type="button" aria-label={`Ampliar foto: ${photo.alt}`} onClick={() => onOpen(first + i)}>
              <Image src={photo.src} alt="" fill sizes={`(max-width: 899px) 84vw, ${Math.round(60 * (photo.w / photo.h))}vh`} />
            </button>
            <p>{photo.caption}</p>
          </li>
        ))}
      </ul>
      {([[-1, "Fotos anteriores", edge.start], [1, "Próximas fotos", edge.end]] as const).map(([side, name, off]) => (
        <button key={side} type="button" className="hang-arrow" data-side={side} disabled={off} aria-label={`${name}: ${project.name}`} onClick={() => slide(side)}>
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={side < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} /></svg>
        </button>
      ))}
    </div>
  );
}

/** Varal de arame farpado com as fotos de cada projeto. */
export function Projects() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);

  // Com a foto aberta, a página de trás não rola.
  useEffect(() => {
    const dialog = viewer.current!;
    const hold = (e: Event) => e.preventDefault();
    dialog.addEventListener("wheel", hold, { passive: false });
    return () => dialog.removeEventListener("wheel", hold);
  }, []);

  const step = (by: number) => setOpen((i) => (i + by + ALL.length) % ALL.length);
  const shown = ALL[open];
  const show = (at: number) => { setOpen(at); viewer.current!.showModal(); };

  return (
    <section className="projects" id="projetos">
          <div className="projects-open">
            <h2>Projetos</h2>
            <p>O que eu vi, e por que ficou.</p>
          </div>
          {projects.map((project) => (
            <article className="project" key={project.id}>
              <div className="project-copy">
                <h3>{project.name}</h3>
                <p className="lead">{project.lead}</p>
                {project.text.map((text) => <p key={text}>{text}</p>)}
                <dl>
                  {project.facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
                </dl>
              </div>
              <div className="project-line"><Wire speed={22} /></div>
              <HangRow project={project} first={ALL.findIndex((photo) => photo.project === project.name)} onOpen={show} />
            </article>
          ))}

      <dialog className="viewer" ref={viewer} aria-label="Foto ampliada"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <figure>
          <div><Image key={shown.src} src={shown.src} alt={shown.alt} fill sizes="100vw" /></div>
          <figcaption><b>{shown.project}</b> {shown.caption}</figcaption>
        </figure>
        <div className="viewer-actions">
          <button type="button" onClick={() => step(-1)}>Anterior</button>
          <button type="button" onClick={() => step(1)}>Próxima</button>
          <button type="button" onClick={() => viewer.current!.close()}>Fechar</button>
        </div>
      </dialog>
    </section>
  );
}
