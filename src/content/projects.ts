// Textos e fotos da seção Projetos. Cada foto: arquivo, largura, altura, legenda, descrição.
export type Photo = { src: string; w: number; h: number; caption: string; alt: string };
export type Project = { id: string; name: string; lead: string; text: string[]; facts: [string, string][]; photos: Photo[] };

const p = (file: string, w: number, h: number, caption: string, alt: string): Photo => ({ src: `/midia/projetos/${file}.jpg`, w, h, caption, alt });

export const projects: Project[] = [
  {
    id: "congado",
    name: "Congado",
    lead: "A história da cidade contada pela rua.",
    text: [
      "Foi a minha primeira vez fotografando o congado, uma tradição afro-brasileira de fé, música e cortejo.",
      "Foi importante para mim como pessoa. No meio do tambor, das fitas e das famílias, eu vi a cidade pela visão da rua.",
    ],
    facts: [["Ano", "2026"], ["O que é", "Projeto pessoal"], ["Primeira vez", "Fotografando o congado"]],
    photos: [
      p("congado1", 2000, 1474, "As fitas puxam o cortejo", "Mulheres de vestido vermelho e turbante branco no cortejo, com fitas presas a uma bandeira vermelha"),
      p("congado3", 1432, 2000, "O peso do tambor", "Senhor de branco tocando um tambor grande com duas baquetas"),
      p("congado2", 1616, 2000, "Quando a rua treme", "Grupo de branco tocando e dançando, com rastros de luz e movimento"),
      p("congado4", 1710, 2000, "No colo, desde cedo", "Homem de camisa vermelha e chapéu branco com um bebê no colo, entre os tambores"),
      p("congado5", 1490, 2000, "Guarda de honra", "Homem de farda branca e quepe ao lado de uma imagem de santo cercada de flores"),
    ],
  },
  {
    id: "backstage",
    name: "Backstage",
    lead: "Tem coisa que só acontece no backstage.",
    text: [
      "Eu também consumo esse tipo de arte. Antes de ir para o meio do público, eu vi o que o público não vê.",
      "Acontece ali e fica ali. O que sobra é o que a câmera pegou, pela minha visão.",
    ],
    facts: [["Ano", "2026"], ["Onde", "Casa Natura, São Paulo"], ["O que é", "Registro de backstage"]],
    photos: [
      p("backstage1", 1380, 2000, "Só a silhueta", "Silhueta de um músico no microfone contra um refletor branco"),
      p("backstage3", 2000, 1334, "Uma casa dentro da casa", "Músicos no palco em frente à projeção de uma casa antiga"),
      p("backstage2", 1568, 2000, "Descalço no palco", "Músico de tranças verdes tocando descalço, com luz roxa ao fundo"),
      p("backstage4", 1494, 2000, "Tudo verde", "Artistas andando pelo palco sob luz verde"),
      p("backstage5", 2000, 1330, "A pausa", "Homem de boné com uma taça na mão, do lado de fora, à noite"),
    ],
  },
  {
    id: "show",
    name: "O show",
    lead: "Minha primeira vez registrando um show em São Paulo.",
    text: [
      "Foi no mesmo dia do backstage. Conheci muito artista que eu admiro e vi a performance de perto, com a câmera na mão.",
      "Mesmo sendo fã, o trabalho era achar o momento único: o borrão, a contraluz, o segundo antes da próxima frase.",
    ],
    facts: [["Ano", "2026"], ["Onde", "Casa Natura, São Paulo"], ["Primeira vez", "Registrando um show em SP"]],
    photos: [
      p("casanatura4", 2000, 1420, "Da altura da plateia", "Artista de boné cantando, visto do meio do público"),
      p("casanatura1", 2000, 1980, "Mais rápido que a câmera", "Artista borrado pelo movimento, sob luz vermelha"),
      p("casanatura2", 1328, 2000, "O grave", "Baixista no palco, em preto e branco"),
      p("casanatura3", 2000, 1552, "Contraluz", "Artista de cabelo cacheado cantando contra os refletores"),
      p("casanatura5", 1992, 2000, "O sax na fumaça", "Artista de boné e saxofonista no palco sob luz verde"),
    ],
  },
];
