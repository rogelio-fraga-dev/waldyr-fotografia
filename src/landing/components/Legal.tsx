import { contact } from "@/landing/content/site";

export const LEGAL = [
  ["/termos", "Termos de uso"],
  ["/privacidade", "Privacidade"],
  ["/retirar-foto", "Retirar uma foto"],
] as const;

/** Casca das páginas de regras. Ao mudar um texto, troque a data. */
export function Legal({ path, title, lead, brief, children }: {
  path: (typeof LEGAL)[number][0]; title: string; lead: string; brief?: string[]; children: React.ReactNode;
}) {
  return (
    <div className="legal wrap">
      <header>
        <a href="/">Waldyr Morais</a>
        <a href="/">Voltar para o site</a>
      </header>
      <main>
        <h1>{title}</h1>
        <p className="legal-lead">{lead}</p>
        {brief && <ul className="legal-brief">{brief.map((item) => <li key={item}>{item}</li>)}</ul>}
        {children}
      </main>
      <footer>
        <div className="legal-talk">
          <h2>Fala comigo</h2>
          <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp {contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <nav aria-label="Regras do site">
          {LEGAL.filter(([href]) => href !== path).map(([href, name]) => <a key={href} href={href}>{name}</a>)}
        </nav>
        <p>Atualizado em 22 de dezembro de 2026.</p>
      </footer>
    </div>
  );
}
