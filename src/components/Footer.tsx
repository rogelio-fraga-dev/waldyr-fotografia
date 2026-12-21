"use client";
import { useRef } from "react";
import { Wire } from "./Wire";
import { contact, whatsappLink } from "@/content/site";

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
          <a className="gold" href={whatsappLink("Salve, Waldyr! Vi seu site e quero trocar uma ideia sobre um trabalho.")}>Chamar no WhatsApp</a>
        </div>
        <div className="globe-slot" data-globe-slot aria-hidden="true" />
        <address>
          <a href={whatsappLink("Salve, Waldyr!")}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.instagram}>@waldyrmorais</a>
          <span>Araguari e Uberlândia, MG</span>
          <span>Som do site: Waldyr Morais</span>
        </address>
      </div>
      <p className="footer-name" ref={name}>Waldyr Morais</p>
    </footer>
  );
}
