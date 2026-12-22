import { faq, whatsappLink } from "@/landing/content/site";

export function Faq() {
  return (
    <section className="faq wrap" id="faq">
      <div className="faq-head">
        <h2>Antes de fechar</h2>
        <p>Ficou outra dúvida? <a href={whatsappLink("uma dúvida")}>Me pergunta no WhatsApp</a></p>
      </div>
      <div>
        {faq.map(({ q, a, link }, i) => (
          <details key={q} name="faq" open={i === 0}>
            <summary>{q}</summary>
            <p>{a}{link && <> <a href={link[0]}>{link[1]}</a></>}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
