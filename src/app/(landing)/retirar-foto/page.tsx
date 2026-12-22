import type { Metadata } from "next";
import { Legal } from "@/landing/components/Legal";
import { contact } from "@/landing/content/site";

export const metadata: Metadata = {
  title: "Retirar uma foto | Waldyr Morais",
  description: "Apareceu em uma foto do Waldyr Morais e quer sair? Veja como pedir.",
};

const ask = "Oi, Waldyr. Eu apareço em uma foto do seu site e quero pedir a retirada. A foto é: ";

export default function Page() {
  return (
    <Legal
      path="/retirar-foto"
      title="Quer sair de uma foto?"
      lead="Eu pergunto antes de fotografar, mas você pode mudar de ideia. É só pedir. Não custa nada e você não precisa explicar o motivo."
    >
      <p className="legal-ask">
        <a href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(ask)}`}>Pedir pelo WhatsApp</a>
        <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Retirada de foto")}&body=${encodeURIComponent(ask)}`}>Pedir por e-mail</a>
      </p>

      <section>
        <h2>Como funciona</h2>
        <ol>
          <li><b>Me mostra a foto.</b> Pode ser um print ou o lugar do site onde ela está.</li>
          <li><b>Eu confirmo que é você.</b> Pergunto só o necessário. Não precisa mandar documento logo de cara.</li>
          <li><b>Eu tiro do site e te aviso.</b> Faço isso o quanto antes, em no máximo 15 dias.</li>
        </ol>
      </section>

      <section>
        <h2>Foto de criança ou adolescente</h2>
        <p>Quem pede é o pai, a mãe ou o responsável. Esse pedido passa na frente. Foto que expõe ou machuca alguém também.</p>
      </section>

      <section>
        <h2>E fora do site?</h2>
        <p>Se a foto também estiver no meu Instagram, fala no mesmo pedido. O que outras pessoas já copiaram ou compartilharam eu não consigo apagar, mas você pode pedir direto para elas.</p>
      </section>
    </Legal>
  );
}
