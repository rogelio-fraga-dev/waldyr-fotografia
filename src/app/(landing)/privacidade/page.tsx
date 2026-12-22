import type { Metadata } from "next";
import { Legal } from "@/landing/components/Legal";

export const metadata: Metadata = {
  title: "Privacidade | Waldyr Morais",
  description: "Quais dados o site do Waldyr Morais usa e quais são os seus direitos pela LGPD.",
};

export default function Page() {
  return (
    <Legal
      path="/privacidade"
      title="Privacidade"
      lead="Quais dados eu uso, para quê, e como você manda neles. Tudo conforme a LGPD, a Lei Geral de Proteção de Dados (Lei 13.709/18)."
      brief={[
        "Este site não tem cadastro, não usa cookies e não rastreia você.",
        "Eu só recebo seus dados quando você me chama.",
        "Você pode pedir para ver, corrigir ou apagar o que eu tenho.",
      ]}
    >
      <section>
        <h2>1. Quem cuida dos seus dados</h2>
        <p>Eu, Waldyr Morais, fotógrafo de Araguari, MG. Pela LGPD, sou o controlador dos dados. Sou eu também que respondo os pedidos sobre privacidade, nos contatos do fim desta página.</p>
      </section>

      <section>
        <h2>2. Quais dados e para quê</h2>
        <dl>
          <div><dt>Quando você me chama</dt><dd>Nome, telefone ou e-mail e o que você contar sobre a ideia. Uso para responder, passar o preço e fazer o trabalho. Base na lei: contrato e conversa antes dele. Se tiver nota ou imposto, também obrigação legal.</dd></div>
          <div><dt>Quando você aparece em uma foto</dt><dd>A sua imagem. Uso para entregar o trabalho e mostrar o meu portfólio. Base na lei: a sua autorização. Em show e evento, quando não dá para falar com cada pessoa do público, o interesse legítimo de registrar e divulgar o trabalho.</dd></div>
          <div><dt>Quando você abre o site</dt><dd>O GitHub, que hospeda o site, registra o endereço IP de quem acessa, por segurança. Eu não recebo nem uso esse registro.</dd></div>
        </dl>
        <p>Eu não vendo dados e não uso reconhecimento de rosto.</p>
      </section>

      <section>
        <h2>3. Por onde os dados passam</h2>
        <p>Pelo WhatsApp e pelo Instagram, que são da Meta, pelo Outlook, que é da Microsoft, e pelo GitHub. Essas empresas podem guardar dados fora do Brasil e seguem as políticas delas. Também posso ter que entregar dados a uma autoridade, quando a lei obrigar.</p>
      </section>

      <section>
        <h2>4. Por quanto tempo eu guardo</h2>
        <p>As conversas e os contatos, enquanto o trabalho durar e pelo tempo que a lei exigir. As fotos do portfólio, até eu trocar ou até você <a href="/retirar-foto">pedir a retirada</a>.</p>
      </section>

      <section>
        <h2>5. Crianças e adolescentes</h2>
        <p>Quem decide sobre a imagem de uma criança é o pai, a mãe ou o responsável. Se você responde por alguém que aparece aqui e quer tirar a foto, me chama. Esse pedido passa na frente dos outros.</p>
      </section>

      <section>
        <h2>6. Os seus direitos</h2>
        <p>A qualquer momento, e de graça, você pode:</p>
        <ul>
          <li>saber se eu tenho dados seus e receber uma cópia;</li>
          <li>corrigir o que estiver errado;</li>
          <li>pedir para apagar ou bloquear;</li>
          <li>saber com quem eu compartilhei;</li>
          <li>voltar atrás em uma autorização;</li>
          <li>se opor a um uso que você não autorizou.</li>
        </ul>
        <p>Eu respondo em até 15 dias. Se alguma coisa eu for obrigado por lei a guardar, explico o motivo. Se você não ficar satisfeito, pode reclamar na <a href="https://www.gov.br/anpd/pt-br">ANPD</a>, que fiscaliza a LGPD, ou no Procon.</p>
      </section>

      <section>
        <h2>7. Segurança</h2>
        <p>O site só abre em conexão segura (https). Se acontecer um vazamento que possa te prejudicar, eu aviso você e a ANPD.</p>
      </section>

      <section>
        <h2>8. O que ainda vem</h2>
        <p>O sistema para achar e comprar fotos ainda não está no ar. Ele vai ter cadastro e pagamento, e esta página vai ser atualizada antes de ele abrir. A data da última versão está no fim da página.</p>
      </section>
    </Legal>
  );
}
