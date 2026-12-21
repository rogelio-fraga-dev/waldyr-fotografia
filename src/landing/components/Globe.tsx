"use client";
import { useEffect, useRef } from "react";
import { Wire } from "@/landing/components/Wire";
import { MOTION, gsap } from "@/landing/lib/motion";

/** O logo em 3D. Um único globo: abre o site, vira o logo do menu e cresce no rodapé. */
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const cover = intro.current!;
    const animate = matchMedia(MOTION).matches;
    let disposed = false;
    let cleanup = () => {};

    // dock: 0 = centro da tela (abertura), 1 = menu
    const pose = { dock: animate ? 0 : 1, spin: 0 };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    let scale = 1;
    const place = () => {
      const size = el.offsetWidth;
      const h = innerHeight;
      const slot = document.querySelector("[data-globe-slot]")!.getBoundingClientRect();
      const home = document.querySelector(".home")!.getBoundingClientRect();
      const t = gsap.utils.clamp(0, 1, (h - slot.top) / slot.height);
      const foot = t * t * (3 - 2 * t);
      const x = mix(mix(document.documentElement.clientWidth / 2, home.left + home.width / 2, pose.dock), slot.left + slot.width / 2, foot);
      const y = mix(mix(h / 2, home.top + home.height / 2, pose.dock), slot.top + slot.height / 2, foot);
      scale = mix(mix(1, (home.width * 1.13) / size, pose.dock), slot.height / size, foot);
      el.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) scale(${scale})`;
    };

    place();
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);

    const wire = cover.querySelector(".wire");
    const hide = () => { cover.style.display = "none"; };
    const reveal = gsap.timeline({ paused: true, onComplete: hide })
      .fromTo(wire, { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: "power3.inOut" })
      .fromTo(pose, { spin: 0 }, { spin: 2.4, duration: 1.5, ease: "power2.out" }, 0)
      .set(cover, { backgroundColor: "#fff" }, 0.95)
      .set(wire, { autoAlpha: 0 }, 0.95)
      .to(cover, { autoAlpha: 0, duration: 0.7, ease: "power2.out" }, 1)
      .to(pose, { dock: 1, duration: 0.8, ease: "power3.inOut", onUpdate: place }, 1);
    if (animate) reveal.play();
    else hide();

    (async () => {
      const T = await import("three");
      if (disposed) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try {
        renderer = new T.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
      } catch {
        return; // sem WebGL, o site segue sem o globo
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
      const pmrem = new T.PMREMGenerator(renderer);
      const env = pmrem.fromScene(studio, 0.02);

      const scene = new T.Scene();
      scene.environment = env.texture;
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
      barbs.position.z = 1.16;
      scene.add(world, barbs, ring(1.24, 0.022));

      const aim = { x: 0, y: 0 };
      const move = (e: PointerEvent) => {
        aim.x = e.clientX / innerWidth - 0.5;
        aim.y = e.clientY / innerHeight - 0.5;
      };
      // No menu o globo é pequeno: desenha em baixa para não serrilhar.
      let buffer = 0;
      const draw = () => {
        const density = Math.min(devicePixelRatio, 2);
        const px = Math.round((scale < 0.3 ? 136 : el.clientWidth) * density);
        if (px !== buffer) renderer.setSize((buffer = px), px, false);
        const drift = animate ? performance.now() / 9000 + scrollY / 900 : 0.35;
        world.rotation.set(0.12, pose.spin + drift, 0);
        const turn = scene.environmentRotation;
        turn.y += (aim.x * 2.4 - turn.y) * 0.08;
        turn.x += (aim.y * 1.4 - turn.x) * 0.08;
        barbs.rotation.set(animate ? performance.now() / 1400 + scrollY / 260 : 0, turn.y * 0.12, 0);
        renderer.render(scene, camera);
      };
      if (animate) {
        addEventListener("pointermove", move);
        gsap.ticker.add(draw);
      }
      draw();
      cleanup = () => {
        gsap.ticker.remove(draw);
        removeEventListener("pointermove", move);
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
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
