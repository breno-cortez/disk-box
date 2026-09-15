/* Diskbox — dados de demonstração (catálogo fictício)
   Nenhum artista, álbum ou imagem real é usado: tudo é gerado
   proceduralmente para fins de protótipo visual. */

const DISKBOX_ALBUMS = [
  { id: "fantasma-eletrico", title: "Fantasma Elétrico", artist: "Rio Solar", year: 2023, genre: "Synth-Pop", rating: 4.3, ratingsCount: 812, hue: 12,
    tracks: [
      { n: 1, title: "Luz de Painel", dur: "3:12", rating: 4.5 },
      { n: 2, title: "Fantasma Elétrico", dur: "4:01", rating: 4.7 },
      { n: 3, title: "Sinal Fraco", dur: "2:54", rating: 3.9 },
      { n: 4, title: "Retrovisor", dur: "3:40", rating: 4.2 },
      { n: 5, title: "Última Estação", dur: "5:08", rating: 4.4 }
    ] },
  { id: "vidro-fosco", title: "Vidro Fosco", artist: "Manhã Cinza", year: 2021, genre: "Indie Rock", rating: 3.8, ratingsCount: 431, hue: 205,
    tracks: [
      { n: 1, title: "Vidro Fosco", dur: "3:33", rating: 3.9 },
      { n: 2, title: "Sala de Espera", dur: "4:12", rating: 3.6 },
      { n: 3, title: "Poeira", dur: "3:05", rating: 4.0 },
      { n: 4, title: "Sete Andares", dur: "3:58", rating: 3.7 }
    ] },
  { id: "combustao", title: "Combustão", artist: "Nervo", year: 2024, genre: "Hardcore", rating: 4.6, ratingsCount: 1204, hue: 8,
    tracks: [
      { n: 1, title: "Ignição", dur: "1:42", rating: 4.5 },
      { n: 2, title: "Combustão", dur: "2:10", rating: 4.8 },
      { n: 3, title: "Fricção", dur: "1:58", rating: 4.6 },
      { n: 4, title: "Cinzas", dur: "2:33", rating: 4.4 }
    ] },
  { id: "baixa-fidelidade", title: "Baixa Fidelidade", artist: "Tape Anêmona", year: 2019, genre: "Bedroom Pop", rating: 4.1, ratingsCount: 356, hue: 265,
    tracks: [
      { n: 1, title: "Quarto 4", dur: "2:48", rating: 4.2 },
      { n: 2, title: "Fita Cansada", dur: "3:21", rating: 4.3 },
      { n: 3, title: "Baixa Fidelidade", dur: "3:59", rating: 4.0 }
    ] },
  { id: "orbita-sul", title: "Órbita Sul", artist: "Marear", year: 2022, genre: "MPB Experimental", rating: 4.7, ratingsCount: 967, hue: 165,
    tracks: [
      { n: 1, title: "Bússola", dur: "4:20", rating: 4.6 },
      { n: 2, title: "Órbita Sul", dur: "5:02", rating: 4.9 },
      { n: 3, title: "Maré Baixa", dur: "3:47", rating: 4.7 },
      { n: 4, title: "Constelação", dur: "4:55", rating: 4.6 }
    ] },
  { id: "sal-neon", title: "Sal & Neon", artist: "Cassete Rosa", year: 2020, genre: "Synthwave", rating: 3.9, ratingsCount: 289, hue: 320,
    tracks: [
      { n: 1, title: "Sal & Neon", dur: "3:36", rating: 4.0 },
      { n: 2, title: "Rodovia", dur: "4:04", rating: 3.8 },
      { n: 3, title: "Miragem", dur: "3:22", rating: 3.9 }
    ] },
  { id: "concreto-mole", title: "Concreto Mole", artist: "Edifício Baixo", year: 2023, genre: "Post-Punk", rating: 4.0, ratingsCount: 512, hue: 40,
    tracks: [
      { n: 1, title: "Concreto Mole", dur: "3:11", rating: 4.1 },
      { n: 2, title: "Elevador", dur: "2:47", rating: 3.9 },
      { n: 3, title: "Vizinho", dur: "3:29", rating: 4.0 }
    ] },
  { id: "ronda-noturna", title: "Ronda Noturna", artist: "Beco 7", year: 2018, genre: "Hip-Hop", rating: 4.4, ratingsCount: 1489, hue: 28,
    tracks: [
      { n: 1, title: "Ronda Noturna", dur: "3:02", rating: 4.5 },
      { n: 2, title: "Esquina", dur: "2:58", rating: 4.3 },
      { n: 3, title: "Farol Baixo", dur: "3:15", rating: 4.4 },
      { n: 4, title: "Madrugada", dur: "3:40", rating: 4.5 }
    ] },
  { id: "ave-rara", title: "Ave Rara", artist: "Iracema Groove", year: 2024, genre: "Neo-Soul", rating: 4.5, ratingsCount: 674, hue: 45,
    tracks: [
      { n: 1, title: "Ave Rara", dur: "4:10", rating: 4.6 },
      { n: 2, title: "Veludo", dur: "3:52", rating: 4.5 },
      { n: 3, title: "Manhã Lenta", dur: "4:28", rating: 4.4 }
    ] },
  { id: "terra-batida", title: "Terra Batida", artist: "Curral Elétrico", year: 2017, genre: "Sertanejo Alternativo", rating: 3.6, ratingsCount: 203, hue: 95,
    tracks: [
      { n: 1, title: "Terra Batida", dur: "3:18", rating: 3.7 },
      { n: 2, title: "Poeira Vermelha", dur: "3:44", rating: 3.5 },
      { n: 3, title: "Cerca Velha", dur: "2:59", rating: 3.6 }
    ] },
  { id: "chuva-acida", title: "Chuva Ácida", artist: "Óxido", year: 2021, genre: "Grunge", rating: 4.2, ratingsCount: 588, hue: 130,
    tracks: [
      { n: 1, title: "Chuva Ácida", dur: "3:50", rating: 4.3 },
      { n: 2, title: "Ferrugem", dur: "4:05", rating: 4.1 },
      { n: 3, title: "Metal Fadigado", dur: "3:33", rating: 4.2 }
    ] },
  { id: "alta-mar", title: "Alta Mar", artist: "Deriva", year: 2023, genre: "Dream Pop", rating: 4.8, ratingsCount: 1032, hue: 190,
    tracks: [
      { n: 1, title: "Alta Mar", dur: "4:44", rating: 4.9 },
      { n: 2, title: "Corrente", dur: "3:59", rating: 4.7 },
      { n: 3, title: "Deriva", dur: "5:15", rating: 4.8 },
      { n: 4, title: "Porto", dur: "4:02", rating: 4.7 }
    ] }
];

const DISKBOX_FEED = [
  { user: "Ana Luiza", handle: "ana.tape", albumId: "baixa-fidelidade", rating: 4.5,
    text: "Essa fita não sai do meu toca-fitas imaginário. Parece que foi gravada só pra mim.", time: "2 h" },
  { user: "Armando", handle: "armando56", albumId: "ronda-noturna", rating: 4.0,
    text: "Não é o que eu ouvia nos anos 90, mas reconheço um disco bem construído quando escuto um.", time: "5 h" },
  { user: "Théo", handle: "theo.vinil", albumId: "orbita-sul", rating: 5.0,
    text: "Faixa 2 é a melhor coisa que a MPB experimental fez essa década. Sem exagero.", time: "8 h" },
  { user: "Iris", handle: "iris.fm", albumId: "combustao", rating: 4.5,
    text: "18 minutos de disco e eu já quero recomeçar. Curto, violento, perfeito.", time: "1 d" },
  { user: "Renan", handle: "renan.deriva", albumId: "alta-mar", rating: 5.0,
    text: "Ouvi de olhos fechados no ônibus e quase perdi meu ponto. Recomendo a experiência completa.", time: "1 d" },
  { user: "Bia", handle: "bia.rosa", albumId: "sal-neon", rating: 3.5,
    text: "Nostálgico do jeito certo, sem parecer pastiche. Só acho que enrola um pouco no meio.", time: "2 d" }
];

const DISKBOX_LISTS = [
  { title: "Pra sentir saudade de algo que nunca vivi", count: 12 },
  { title: "Discos pra ouvir sozinho às 2h da manhã", count: 8 },
  { title: "Estreias de 2024 que já são clássicas", count: 15 }
];

/* Gera uma "capa" abstrata em CSS a partir do hue do álbum —
   substitui arte de capa real por um padrão gráfico gerado. */
function diskboxCoverStyle(hue, variant) {
  variant = variant || 0;
  const h1 = hue;
  const h2 = (hue + 35) % 360;
  const patterns = [
    `radial-gradient(circle at 30% 30%, hsl(${h1} 70% 55%) 0%, hsl(${h2} 60% 22%) 60%, hsl(${h1} 55% 10%) 100%)`,
    `linear-gradient(155deg, hsl(${h1} 65% 45%) 0%, hsl(${h2} 55% 18%) 55%, hsl(${h1} 40% 8%) 100%)`,
    `conic-gradient(from 210deg at 50% 50%, hsl(${h1} 60% 40%), hsl(${h2} 55% 20%), hsl(${h1} 60% 40%))`
  ];
  return patterns[variant % patterns.length];
}

function diskboxGetAlbum(id) {
  return DISKBOX_ALBUMS.find(a => a.id === id);
}

function diskboxStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let out = "";
  for (let i = 0; i < full; i++) out += "★";
  if (half) out += "½";
  return out;
}
