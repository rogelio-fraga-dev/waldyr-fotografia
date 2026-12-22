import { projects } from "./projects";

// Todo o texto e todas as mídias do site ficam aqui. Para trocar uma foto, troque o caminho.
const m = (file: string) => `/midia/${file}`;

export const contact = {
  whatsapp: "5534988075871",
  phone: "(34) 98807-5871",
  email: "waldyrmorais@outlook.com",
  instagram: "https://www.instagram.com/waldyrmorais/",
};

// Mensagem que já vai escrita no WhatsApp. Nos serviços, o assunto é o nome do serviço.
export const whatsappLink = (subject = "um trabalho") =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Salve, Waldyr! Vi seu site e me interessei, queria trocar uma ideia sobre ${subject}.`)}`;

export const heroShots = [m("projetos/casanatura1.jpg"), m("projetos/backstage3.jpg"), m("projetos/congado2.jpg"), m("projetos/casanatura4.jpg")];

// Carrossel da faixa diagonal: fotos dos projetos e algumas do filme.
const fromProjects = (file: string) => {
  const { src, alt, w, h } = projects.flatMap((project) => project.photos).find((photo) => photo.src.endsWith(`/${file}.jpg`))!;
  return { src, alt, ratio: w / h };
};

export const stripShots: { src: string; alt: string; ratio: number }[] = [
  fromProjects("casanatura1"),
  fromProjects("congado1"),
  fromProjects("backstage2"),
  fromProjects("casanatura2"),
  fromProjects("backstage4"),
  fromProjects("congado3"),
  { src: m("filme/filme-som.jpg"), alt: "Jovem de boné ao lado de um carro de som", ratio: 16 / 9 },
  fromProjects("congado4"),
  fromProjects("backstage3"),
  fromProjects("casanatura5"),
  fromProjects("congado2"),
  { src: m("waldyr/waldyr2.jpg"), alt: "Waldyr com a câmera no meio da fumaça amarela", ratio: 3 / 2 },
  fromProjects("backstage1"),
  fromProjects("casanatura4"),
];

export const about = {
  title: "Tem momento que só eu vejo.",
  text: [
    "Eu sou o Waldyr Morais. Comecei há 13 anos, quando vi umas fotos bonitas e quis fazer a mesma coisa.",
    "Meu estilo é a rua, o movimento. O que eu entrego é a minha visão: aquele segundo que passa e quase ninguém percebe.",
    "O trabalho que abriu as portas para mim foi o Preto & Prata, logo aqui embaixo.",
  ],
  facts: [
    ["Fotografa há", "13 anos"],
    ["Base", "Araguari e Uberlândia, MG"],
    ["Viaja", "Dependendo do evento"],
  ],
  photo: m("waldyr/waldyr3.jpg"),
  alt: "Waldyr de boné, com a mão cobrindo parte do rosto, iluminado pelo flash em uma festa",
};

export const plates = [
  { src: m("preto-e-prata/pretoeprata1.png"), alt: "Dois meninos com correntes de prata, um em pé e outro agachado, na rua" },
  { src: m("preto-e-prata/pretoeprata2.png"), alt: "Menino segurando correntes de prata com as duas mãos" },
  { src: m("preto-e-prata/pretoeprata3.png"), alt: "Dois meninos com correntes de prata olhando para a câmera" },
];

export const services = [
  {
    name: "Shows e eventos",
    text: "No meio da pista, perto do palco, onde a noite acontece.",
    detail: "Eu registro o artista, o público e o que rola entre os dois: a contraluz, o borrão, a mão para cima. É foto para divulgar o próximo show e para quem foi lembrar que estava lá.",
    audience: "Artistas, casas de show e festas",
    src: m("projetos/casanatura3.jpg"),
  },
  {
    name: "Backstage",
    text: "O que rola atrás da câmera do videoclipe.",
    detail: "Enquanto o clipe é gravado, eu acompanho a equipe, a espera, a preparação e a resenha. Vira material para anunciar o lançamento e para mostrar como tudo foi feito.",
    audience: "Artistas e produtoras",
    src: m("projetos/backstage2.jpg"),
  },
  {
    name: "Videoclipes",
    text: "A sua música com a cara da rua.",
    detail: "Você traz a música e a ideia, e a gente conversa sobre o lugar, a luz e o movimento. O cenário é de verdade: a rua, o carro, a quebrada, a sua gente.",
    audience: "MCs, cantores e grupos",
    src: m("filme/filme-som.jpg"),
  },
  {
    name: "Filmes",
    text: "História real, com linguagem de cinema.",
    detail: "Para quando a ideia pede mais do que um clipe: um manifesto, uma homenagem, a história de alguém. O 20 de novembro, logo aqui embaixo, é um deles.",
    audience: "Coletivos, marcas e projetos pessoais",
    src: m("filme/filme-pista.jpg"),
  },
];

export const system = {
  title: "Foi no rolê? Sua foto vai estar aqui.",
  text: "Eu fotografo a noite e subo tudo para cá. Você acha a sua foto, paga e baixa na hora, sem precisar me pedir no direct.",
  steps: [
    { name: "Ache o rolê", text: "Aponte a câmera para o QR code da festa ou abra o link. As fotos ficam separadas por horário." },
    { name: "Escolha a foto", text: "Toque nas que você quer levar. A prévia vem com marca d'água e já mostra o preço." },
    { name: "Pague", text: "No Pix ou no cartão. O pagamento é confirmado sozinho, sem mandar comprovante." },
    { name: "Baixe a original", text: "Em alta e sem marca. Ela fica guardada na sua conta para baixar de novo." },
  ],
  extras: [
    { name: "Contratou um trabalho?", text: "Suas fotos e vídeos ficam em uma galeria fechada, que só você abre." },
    { name: "Não quer aparecer?", text: "Toda foto tem um botão para pedir a retirada." },
  ],
  rules: { name: "Tudo com regra clara", text: "Como eu cuido das fotos, dos seus dados e de quem aparece." },
};

// Textos fictícios. Aparecem com a etiqueta EXEMPLO aqui e na prévia; no domínio final, não.
export const exampleTestimonials = [
  "Aqui entra o depoimento de quem contratou para um show.",
  "Aqui entra o depoimento de quem gravou um videoclipe.",
];

export const faq: { q: string; a: string; link?: [href: string, text: string] }[] = [
  {
    q: "Como funciona para fechar um trabalho?",
    a: "Me chama no WhatsApp e conta a ideia: o que é, o dia, a cidade e o que você precisa. A gente acerta o valor, você manda o sinal e a data é sua.",
  },
  {
    q: "Quanto custa?",
    a: "Não tenho tabela, porque a noite de um show é bem diferente de um videoclipe. O valor depende do trabalho, do tempo e da cidade. Me conta a ideia e eu te passo o preço.",
  },
  {
    q: "Como reservo a data?",
    a: "Com um sinal de 20% do valor. É ele que segura o dia na minha agenda. O restante a gente combina na conversa.",
  },
  {
    q: "Você só atende em Araguari e Uberlândia?",
    a: "Não. Essa é a minha base, mas dependendo do evento eu viajo. Em 2026 fotografei na Casa Natura, em São Paulo. Me fala a cidade e a data para a gente ver.",
  },
  {
    q: "Em quanto tempo eu recebo o material?",
    a: "O prazo e a forma de entrega são combinados antes, porque mudam de um trabalho para o outro. Se você tem data para lançar ou postar, me avisa na primeira conversa.",
  },
  {
    q: "Dá para manter o trabalho em sigilo?",
    a: "Dá. O que a gente combinar fica entre a gente. Se alguma coisa só pode sair depois do lançamento, é só me falar.",
  },
  {
    q: "Fui em um rolê que você fotografou. Como acho a minha foto?",
    a: "Em breve, aqui no site. Você abre o rolê pelo QR code da festa ou pelo botão Entrar, escolhe a foto, paga e baixa a original na hora.",
  },
  {
    q: "E se eu não quiser aparecer em uma foto?",
    a: "Eu pergunto antes de fotografar, mas você pode mudar de ideia. É só pedir que eu tiro do site. No sistema novo, toda foto vai ter um botão para isso.",
    link: ["/retirar-foto", "Pedir a retirada"],
  },
];
