import type { Metadata } from "next";
import { Legal } from "@/landing/components/Legal";

export const metadata: Metadata = {
  title: "Termos de uso | Waldyr Morais",
  description: "As regras para usar o site e as fotos do Waldyr Morais.",
};

export default function Page() {
  return (
    <Legal
      path="/termos"
      title="Termos de uso"
      lead="As regras para usar este site e as fotos que estão nele. Quem navega aqui concorda com elas."
      brief={[
        "Pode ver tudo e mandar o link para quem quiser.",
        "Quer usar uma foto ou um vídeo? Fala comigo antes.",
        "Trabalho só está fechado quando a gente combina por escrito.",
      ]}
    >
      <section>
        <h2>1. O que é este site</h2>
        <p>É o meu portfólio. Eu sou o Waldyr Morais, fotógrafo de Araguari, MG. Aqui eu mostro meu trabalho, e você me chama para conversar sobre o seu.</p>
      </section>

      <section>
        <h2>2. As fotos e os vídeos têm dono</h2>
        <p>As fotos e os vídeos deste site são protegidos pela Lei de Direitos Autorais (Lei 9.610/98). Você pode compartilhar o link do site. Sem a minha autorização por escrito, não pode:</p>
        <ul>
          <li>baixar, copiar ou publicar as imagens em outro lugar;</li>
          <li>cortar, editar ou tirar o crédito;</li>
          <li>vender, imprimir ou usar em propaganda, capa ou flyer;</li>
          <li>usar para treinar ou alimentar inteligência artificial.</li>
        </ul>
        <p>Músicas, marcas, obras e nomes que aparecem nos registros são dos seus donos. Mostrar um show aqui não quer dizer que o artista, a casa ou a produção patrocina este site.</p>
      </section>

      <section>
        <h2>3. Quem aparece nas fotos</h2>
        <p>Meu jeito de trabalhar é perguntar primeiro e fotografar depois. A maioria das fotos foi feita com a pessoa presente e de acordo.</p>
        <p>A imagem continua sendo de quem aparece. Ninguém pode pegar uma foto daqui e usar o rosto da pessoa para outra coisa. Se você aparece e quer sair, <a href="/retirar-foto">peça a retirada</a>.</p>
      </section>

      <section>
        <h2>4. Fechar um trabalho</h2>
        <p>A conversa pelo WhatsApp é um pedido de orçamento, não um contrato. O trabalho está fechado quando a gente combina por escrito o serviço, o valor e a data, e o sinal de 20% é pago.</p>
        <p>Prazo de entrega, uso das imagens, sigilo, remarcação e cancelamento também entram nesse combinado. Nada nestes termos tira os direitos que o Código de Defesa do Consumidor te dá.</p>
      </section>

      <section>
        <h2>5. Compra de fotos</h2>
        <p>A venda de fotos pelo site ainda não começou. As regras de compra, pagamento e devolução vão estar nesta página antes da primeira venda.</p>
      </section>

      <section>
        <h2>6. Outros sites</h2>
        <p>Alguns links levam para o Instagram e para o WhatsApp. Lá valem as regras deles, não as minhas.</p>
      </section>

      <section>
        <h2>7. Se algo der errado</h2>
        <p>O site pode sair do ar ou ter algum erro. Se você achar um, me avisa que eu corrijo.</p>
        <p>Vale a lei brasileira. Se a gente não se resolver na conversa, o caso vai para a Justiça de Araguari, MG. Se você for consumidor, pode escolher a da sua cidade.</p>
      </section>

      <section>
        <h2>8. Mudanças</h2>
        <p>Estes termos podem mudar. A data da última versão está no fim da página.</p>
      </section>
    </Legal>
  );
}
