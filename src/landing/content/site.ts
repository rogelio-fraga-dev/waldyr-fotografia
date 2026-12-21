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
    ["Também faz", "Música, como a que toca neste site"],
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
  { name: "Shows e eventos", text: "No meio da pista, perto do palco, onde a noite acontece.", src: m("projetos/casanatura3.jpg") },
  { name: "Backstage", text: "O que rola atrás da câmera do videoclipe.", src: m("projetos/backstage2.jpg") },
  { name: "Videoclipes", text: "A sua música com a cara da rua.", src: m("filme/filme-som.jpg") },
  { name: "Filmes", text: "História real, com linguagem de cinema.", src: m("filme/filme-pista.jpg") },
];

export const steps = [
  { name: "Ache o rolê", text: "Pelo link ou pelo QR code da festa." },
  { name: "Escolha a foto", text: "A prévia vem com marca d'água." },
  { name: "Pague no Pix", text: "Cada foto tem o seu preço." },
  { name: "Baixe a original", text: "Limpa e em alta, direto no celular." },
];

// Textos fictícios. Aparecem com a etiqueta EXEMPLO aqui e na prévia; no domínio final, não.
export const exampleTestimonials = [
  "Aqui entra o depoimento de quem contratou para um show.",
  "Aqui entra o depoimento de quem gravou um videoclipe.",
];

export const faq = [
  { q: "Onde você atende?", a: "Araguari e Uberlândia. Dependendo do evento, vou para outros lugares." },
  { q: "Quanto custa?", a: "Depende do trabalho. Me chama no WhatsApp e conta a ideia." },
  { q: "Como reservo a data?", a: "Com um sinal de 20% do valor." },
  { q: "Como acho as fotos do rolê em que eu fui?", a: "Em breve, aqui no site, pelo botão Entrar." },
];
