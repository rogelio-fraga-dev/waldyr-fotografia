"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Wire } from "@/landing/components/Wire";
import { MOTION, gsap, useGSAP } from "@/landing/lib/motion";
import { projects } from "@/landing/content/projects";

const ALL = projects.flatMap((project) => project.photos.map((photo) => ({ ...photo, project: project.name })));
// Igual ao @media da seção em globals.css
const WIDE = `${MOTION} and (min-width: 900px) and (min-height: 560px)`;

/** Varal de arame farpado: no computador as fotos correm de lado enquanto a página desce; no celular, deslizam com o dedo. */
export function Projects() {
  const root = useRef<HTMLElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(WIDE, () => {
      const cleanups = gsap.utils.toArray<HTMLElement>(".project").map((project, i) => {
        const row = project.querySelector<HTMLElement>(".hang-row")!;
        const photos = project.querySelectorAll<HTMLElement>(".hang");
        const distance = () => Math.max(0, row.scrollWidth - document.documentElement.clientWidth);
        const back = i % 2 === 1; // cada fileira corre para um lado
        const rest = gsap.delayedCall(0.12, () => {
          gsap.to(photos, { rotation: 0, duration: 2.2, ease: "elastic.out(1, 0.25)", stagger: 0.015, overwrite: true });
        }).pause();
        const slide = gsap.fromTo(row, { x: () => (back ? -distance() : 0) }, {
          x: () => (back ? 0 : -distance()), ease: "none",
          scrollTrigger: {
            trigger: row, start: "top 80%", end: "bottom 30%", scrub: true, invalidateOnRefresh: true,
            onUpdate: (self) => {
              const lean = gsap.utils.clamp(-9, 9, (self.getVelocity() / 260) * (back ? -1 : 1));
              if (Math.abs(lean) < 0.4) return;
              gsap.to(photos, { rotation: lean, duration: 0.35, ease: "power2.out", overwrite: true });
              rest.restart(true);
            },
          },
        });

        // Navegando pelo teclado, a página acompanha a foto em foco.
        const follow = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          const trigger = slide.scrollTrigger;
          if (!trigger || !distance() || !target.matches(":focus-visible")) return;
          const reach = gsap.utils.clamp(0, 1, (target.parentElement!.offsetLeft - innerWidth * 0.3) / distance());
          scrollTo(0, trigger.start + (back ? 1 - reach : reach) * (trigger.end - trigger.start));
        };
        row.addEventListener("focusin", follow);
        return () => row.removeEventListener("focusin", follow);
      });
      return () => cleanups.forEach((clean) => clean());
    });

    // No celular as fotos balançam quando entram na tela.
    mm.add(`${MOTION} and (max-width: 899px)`, () => {
      gsap.utils.toArray<HTMLElement>(".project").forEach((project) => {
        gsap.fromTo(project.querySelectorAll(".hang"), { rotation: 9 },
          { rotation: 0, duration: 2.4, ease: "elastic.out(1, 0.28)", stagger: 0.09, scrollTrigger: { trigger: project.querySelector(".hang-row"), start: "top 80%" } });
      });
    });
  }, { scope: root });

  // Com a foto aberta, a página de trás não rola.
  useEffect(() => {
    const dialog = viewer.current!;
    const hold = (e: Event) => e.preventDefault();
    dialog.addEventListener("wheel", hold, { passive: false });
    return () => dialog.removeEventListener("wheel", hold);
  }, []);

  const step = (by: number) => setOpen((i) => (i + by + ALL.length) % ALL.length);
  const shown = ALL[open];
  let index = 0;

  return (
    <section className="projects" id="projetos" ref={root}>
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
              <ul className="hang-row">
                {project.photos.map((photo) => {
                  const at = index++;
                  return (
                    <li className="hang" key={photo.src} style={{ "--ratio": photo.w / photo.h } as React.CSSProperties}>
                      <button type="button" aria-label={`Ampliar foto: ${photo.alt}`} onClick={() => { setOpen(at); viewer.current!.showModal(); }}>
                        <Image src={photo.src} alt="" fill sizes={`(max-width: 899px) 84vw, ${Math.round(60 * (photo.w / photo.h))}vh`} />
                      </button>
                      <p>{photo.caption}</p>
                    </li>
                  );
                })}
              </ul>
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
