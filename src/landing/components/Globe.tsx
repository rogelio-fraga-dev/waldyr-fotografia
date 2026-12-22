"use client";
import { useEffect, useRef } from "react";
import { Wire } from "@/landing/components/Wire";
import { MOTION, gsap } from "@/landing/lib/motion";
import { asset } from "@/shared/asset";

/** O logo em 3D. Um único globo: abre o site, vira o logo do menu e cresce no rodapé. */
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const cover = intro.current!;
    const animate = matchMedia(MOTION).matches;
    // No celular a página rola fora do JavaScript, então perseguir o scroll treme. Lá o globo pousa dentro do rodapé.
    const mobile = matchMedia("(hover: none), (max-width: 899px)").matches;
    let landed = false;
    let draw = () => {};
    let disposed = false;
    let cleanup = () => {};

    // dock: 0 = centro da tela (abertura), 1 = menu
    const pose = { dock: animate ? 0 : 1, spin: 0 };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    let scale = 1;
    const place = () => {
      if (landed) return;
      const size = el.offsetWidth;
      const h = innerHeight;
      const slot = document.querySelector("[data-globe-slot]")!.getBoundingClientRect();
      const home = document.querySelector(".home")!.getBoundingClientRect();
      const t = gsap.utils.clamp(0, 1, (h - slot.top) / slot.height);
      const foot = mobile ? 0 : t * t * (3 - 2 * t);
      const x = mix(mix(document.documentElement.clientWidth / 2, home.left + home.width / 2, pose.dock), slot.left + slot.width / 2, foot);
      const y = mix(mix(h / 2, home.top + home.height / 2, pose.dock), slot.top + slot.height / 2, foot);
      scale = mix(mix(1, (home.width * 1.13) / size, pose.dock), slot.height / size, foot);
      el.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) scale(${scale})`;
      el.style.zIndex = foot > 0.5 ? "39" : ""; // no rodapé, passa por baixo do menu
    };

    place();
    if (!mobile) addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);

    // Celular: perto do rodapé o globo muda para dentro dele (fora da tela, sem tranco) e voa do menu até lá.
    // O voo é uma animação do navegador e a rolagem é a nativa: as duas correm sem depender do JavaScript.
    const home = document.querySelector<HTMLElement>(".home")!;
    const slot = document.querySelector<HTMLElement>("[data-globe-slot]")!;
    const nest = el.parentNode!;
    const watchers: IntersectionObserver[] = [];
    let close = false; // rodapé chegando
    let seen = false; // lugar do globo já aparece na tela
    const dock = () => {
      if (!landed) return;
      landed = false;
      nest.insertBefore(el, cover.nextSibling);
      el.classList.remove("landed");
      el.style.opacity = "";
      home.style.backgroundImage = "";
      place();
      draw();
    };
    const fly = () => {
      if (!landed || el.style.opacity !== "0") return;
      const from = home.getBoundingClientRect();
      const to = slot.getBoundingClientRect();
      home.style.backgroundImage = "";
      el.style.opacity = "1";
      if (!animate) return;
      const x = from.left + from.width / 2 - to.left - to.width / 2;
      const y = from.top + from.height / 2 - to.top - to.height / 2;
      slot.style.zIndex = "45"; // sai de cima do menu
      el.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${(from.width * 1.13) / to.width})` }, { transform: "none" }],
        { duration: 1000, easing: "cubic-bezier(.3, .7, .2, 1)" },
      ).onfinish = () => { slot.style.zIndex = ""; };
    };
    const land = () => {
      if (landed || pose.dock < 1) return;
      draw();
      home.style.backgroundImage = `url(${el.toDataURL()})`; // o menu fica com um retrato parado do globo
      landed = true;
      slot.append(el);
      el.classList.add("landed");
      el.style.transform = "";
      el.style.opacity = "0";
      draw();
      if (seen) fly();
    };
    if (mobile) {
      watchers.push(
        new IntersectionObserver((all) => { close = all.at(-1)!.isIntersecting; if (close) land(); else dock(); }, { rootMargin: "45% 0px" }),
        new IntersectionObserver((all) => { seen = all.at(-1)!.isIntersecting; if (seen) fly(); }, { threshold: 0.4 }),
      );
      watchers.forEach((watcher) => watcher.observe(slot));
    }

    const wire = cover.querySelector(".wire");
    const hide = () => {
      cover.style.display = "none";
      if (close) land(); // a página abriu já no rodapé
    };
    const reveal = gsap.timeline({ paused: true, onComplete: hide })
      .fromTo(wire, { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: "power3.inOut" })
      .fromTo(pose, { spin: 0 }, { spin: 2.4, duration: 1.5, ease: "power2.out" }, 0)
      .set(cover, { backgroundColor: "#fff" }, 0.95)
      .set(wire, { autoAlpha: 0 }, 0.95)
      .to(cover, { autoAlpha: 0, duration: 0.7, ease: "power2.out" }, 1)
      .to(pose, { dock: 1, duration: 0.8, ease: "power3.inOut", onUpdate: place }, 1);
    if (animate) reveal.play();
    else hide();

    // Sem placa de vídeo (aparelho antigo ou sem memória), entra uma foto do globo no lugar.
    const still = (on: boolean) => {
      const page = document.documentElement;
      page.style.setProperty("--still", `url(${asset("/midia/globo.webp")})`);
      page.classList.toggle("no-globe", on);
    };

    (async () => {
      const [T, { mergeGeometries }] = await Promise.all([import("three"), import("three/examples/jsm/utils/BufferGeometryUtils.js")]);
      if (disposed) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try {
        renderer = new T.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
      } catch {
        return still(true);
      }
      renderer.toneMapping = T.ACESFilmicToneMapping;

      // Estúdio escuro com faixas de luz: é o que dá o reflexo cromado.
      const studio = new T.Scene();
      studio.background = new T.Color(0x0b0b0b);
      const light = (x: number, y: number, z: number, w: number, h: number, power: number) => {
        const panel = new T.Mesh(
          new T.PlaneGeometry(w, h),
          new T.MeshBasicMaterial({ color: new T.Color().setScalar(power), side: T.DoubleSide }),
        );
        panel.position.set(x, y, z);
        panel.lookAt(0, 0, 0);
        studio.add(panel);
      };
      light(0, 6, 2, 9, 2, 9);
      light(-6, 1, 3, 1.4, 8, 7);
      light(6, 0, 2, 1, 8, 5);
      light(0, -6, 3, 6, 1, 3);
      light(2, 2, 7, 1.2, 4, 5);
      const scene = new T.Scene();
      let env: ReturnType<InstanceType<typeof T.PMREMGenerator>["fromScene"]>;
      const reflect = () => {
        const pmrem = new T.PMREMGenerator(renderer);
        env = pmrem.fromScene(studio, 0.02);
        scene.environment = env.texture;
        pmrem.dispose();
      };
      reflect();
      // O navegador pode tomar a placa de vídeo. Na volta o reflexo é refeito, senão o globo fica preto.
      const lost = () => still(true);
      const back = () => {
        reflect();
        still(false);
      };
      el.addEventListener("webglcontextlost", lost);
      el.addEventListener("webglcontextrestored", back);
      const camera = new T.PerspectiveCamera(30, 1, 0.1, 20);
      camera.position.z = 6.6;
      const chrome = new T.MeshStandardMaterial({ color: 0xe2e2e2, metalness: 1, roughness: 0.13 });

      const world = new T.Group();
      const ring = (radius: number, tube: number) => new T.Mesh(new T.TorusGeometry(radius, tube, 14, 80), chrome);
      for (let i = 0; i < 3; i++) {
        const meridian = ring(1.12, 0.05);
        meridian.rotation.y = (i * Math.PI) / 3;
        world.add(meridian);
      }
      for (const lat of [-0.55, 0.55]) {
        const parallel = ring(Math.sqrt(1.12 ** 2 - lat ** 2), 0.05);
        parallel.rotation.x = Math.PI / 2;
        parallel.position.y = lat;
        world.add(parallel);
      }

      const barbs = new T.Group();
      for (const y of [-0.05, 0.05]) {
        const strand = new T.Mesh(new T.CylinderGeometry(0.032, 0.032, 3.05, 10), chrome);
        strand.rotation.z = Math.PI / 2;
        strand.position.y = y;
        barbs.add(strand);
      }
      for (const cx of [-0.95, 0, 0.95]) {
        for (let i = 0; i < 4; i++) {
          const coil = new T.Mesh(new T.TorusGeometry(0.12, 0.032, 8, 24), chrome);
          coil.rotation.y = Math.PI / 2 - 0.35;
          coil.position.x = cx + (i - 1.5) * 0.075;
          barbs.add(coil);
        }
        for (const side of [-1, 1]) {
          for (const up of [-1, 1]) {
            const spike = new T.Mesh(new T.CylinderGeometry(up > 0 ? 0.004 : 0.036, up > 0 ? 0.036 : 0.004, 0.36, 8), chrome);
            spike.position.set(cx + side * 0.2, up * 0.2, 0);
            spike.rotation.z = -side * up * 0.45;
            barbs.add(spike);
          }
        }
      }
      // Junta as peças: a placa de vídeo desenha 3 objetos em vez de 32.
      const weld = (group: InstanceType<typeof T.Group>) => {
        const parts = (group.children as InstanceType<typeof T.Mesh>[]).map((part) => {
          part.updateMatrix();
          return part.geometry.applyMatrix4(part.matrix);
        });
        group.clear();
        group.add(new T.Mesh(mergeGeometries(parts), chrome));
      };
      weld(world);
      weld(barbs);
      barbs.position.z = 1.16;
      scene.add(world, barbs, ring(1.24, 0.022));

      const aim = { x: 0, y: 0 };
      const move = (e: PointerEvent) => {
        aim.x = e.clientX / innerWidth - 0.5;
        aim.y = e.clientY / innerHeight - 0.5;
      };
      // No menu o globo é pequeno: desenha em baixa para não serrilhar.
      let buffer = 0;
      draw = () => {
        const density = Math.min(devicePixelRatio, 2);
        const px = Math.round((scale < 0.3 && !landed ? 136 : el.clientWidth) * density);
        if (px !== buffer) renderer.setSize((buffer = px), px, false);
        const drift = animate ? performance.now() / 9000 + scrollY / 900 : 0.35;
        world.rotation.set(0.12, pose.spin + drift, 0);
        const turn = scene.environmentRotation;
        turn.y += (aim.x * 2.4 - turn.y) * 0.08;
        turn.x += (aim.y * 1.4 - turn.x) * 0.08;
        barbs.rotation.set(animate ? performance.now() / 1400 + scrollY / 260 : 0, turn.y * 0.12, 0);
        renderer.render(scene, camera);
      };
      // Pequeno no menu do celular, metade dos quadros basta.
      let skip = false;
      const tick = () => {
        skip = !skip && mobile && !landed && pose.dock === 1;
        if (!skip) draw();
      };
      if (animate) {
        if (!mobile) addEventListener("pointermove", move);
        gsap.ticker.add(tick);
      }
      draw();
      cleanup = () => {
        gsap.ticker.remove(tick);
        removeEventListener("pointermove", move);
        el.removeEventListener("webglcontextlost", lost);
        el.removeEventListener("webglcontextrestored", back);
        env.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      watchers.forEach((watcher) => watcher.disconnect());
      dock();
      reveal.kill();
      removeEventListener("scroll", place);
      removeEventListener("resize", place);
      cleanup();
    };
  }, []);

  return (
    <>
      <div className="intro" ref={intro} aria-hidden="true"><Wire speed={120} /></div>
      <canvas className="globe" ref={canvas} aria-hidden="true" />
    </>
  );
}
