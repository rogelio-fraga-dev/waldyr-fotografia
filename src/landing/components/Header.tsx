"use client";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  ["#sobre", "Sobre"],
  ["#preto-e-prata", "Preto & Prata"],
  ["#projetos", "Projetos"],
  ["#servicos", "Serviços"],
  ["#filme", "Filme"],
  ["#contato", "Contato"],
];

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);

  // Fora do topo o menu ganha fundo, para o texto da página não passar por trás dele.
  useEffect(() => {
    const check = () => setSolid(scrollY > 60);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  const links = LINKS.map(([href, name]) => <a key={href} href={href} onClick={() => menu.current!.close()}>{name}</a>);
  return (
    <header className="header" data-solid={solid || undefined}>
      <a href="#top" className="home" aria-label="Waldyr Morais, início" />
      <nav aria-label="Principal">{links}</nav>
      <a className="enter" href="#sistema">Entrar</a>
      <button type="button" className="menu-open" onClick={() => menu.current!.showModal()}>Menu</button>
      <dialog className="menu" ref={menu} aria-label="Menu">
        <button type="button" onClick={() => menu.current!.close()}>Fechar</button>
        <nav aria-label="Menu">{links}</nav>
      </dialog>
    </header>
  );
}
