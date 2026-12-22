"use client";
import { useRef } from "react";
import { LEGAL } from "@/landing/components/Legal";
import { Wire } from "@/landing/components/Wire";
import { contact, whatsappLink } from "@/landing/content/site";

export function Footer() {
  const name = useRef<HTMLParagraphElement>(null);
  return (
    <footer className="footer" id="contato" onPointerMove={(e) => {
      const box = name.current!.getBoundingClientRect();
      name.current!.style.setProperty("--gx", `${e.clientX - box.left}px`);
      name.current!.style.setProperty("--gy", `${e.clientY - box.top}px`);
    }}>
      <Wire speed={36} />
      <div className="wrap footer-top">
        <div>
          <h2>Bora pra rua?</h2>
          <a className="gold" href={whatsappLink()}>Chamar no WhatsApp</a>
        </div>
        <div className="globe-slot" data-globe-slot aria-hidden="true" />
        <address>
          <a href={whatsappLink()}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.instagram}>@waldyrmorais</a>
          <span>Araguari e Uberlândia, MG</span>
        </address>
      </div>
      <p className="footer-name" ref={name}>Waldyr Morais</p>
      <nav className="footer-rules wrap" aria-label="Regras do site">
        {LEGAL.map(([href, name]) => <a key={href} href={href}>{name}</a>)}
        <span>© 2026 Waldyr Morais</span>
      </nav>
    </footer>
  );
}
