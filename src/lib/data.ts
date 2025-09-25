
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);


export const heroContent = {
  title: "Liberte Seu Talento Musical: Domine a Música Sem Cifras!",
  subtitle: "Descubra o método que músicos experientes queriam ter aprendido no começo.",
  imageUrl: "https://i.postimg.cc/B67dzC8y/violao-minha-imagem.jpg",
  imageAlt: "Ouvido com notas musicais",
  imageHint: "ear music"
};

export type Module = {
  title: string;
  description: string;
  iconUrl: string;
  bulletPoints: string[];
};

export const modules: Module[] = [
  {
    title: 'MÓDULO 1: O PODER DA MUSICALIDADE',
    description: 'Desvende o potencial do seu ouvido musical.',
    iconUrl: 'https://i.postimg.cc/cL9W2hWS/metodo.png',
    bulletPoints: [
      'Aprenda a reproduzir as músicas que você mais gosta.',
      'Desenvolva a percepção musical para tocar com mais confiança.',
      'Técnicas práticas para acelerar seu aprendizado.'
    ]
  },
  {
    title: 'MÓDULO 2: TREINAMENTO HARMÔNICO',
    description: 'Domine os acordes e as progressões.',
    iconUrl: 'https://i.postimg.cc/QtxnHhg7/cifra.png',
    bulletPoints: [
      'Identifique acordes de ouvido em qualquer música.',
      'Entenda como as harmonias funcionam na prática.',
      'Crie seus próprios arranjos e improvisos.'
    ]
  },
  {
    title: 'MÓDULO 3: MELODIA E RITMO',
    description: 'Sinta a pulsação e cante as melodias.',
    iconUrl: 'https://i.postimg.cc/RFFXvG9Q/percepcao-corrigido.png',
    bulletPoints: [
      'Tire solos e melodias sem precisar de partitura.',
      'Desenvolva seu senso rítmico para tocar no tempo certo.',
      'Aplique o conhecimento em qualquer instrumento.'
    ]
  },
  {
    title: 'MÓDULO 4: APLICAÇÃO PRÁTICA',
    description: 'Leve seu conhecimento para o mundo real.',
    iconUrl: 'https://i.postimg.cc/kMRL8X3N/treino-com-msc-reais.png',
    bulletPoints: [
      'Participe de jam sessions com mais segurança.',
      'Toque suas músicas favoritas em rodas de amigos.',
      'Prepare-se para apresentações ao vivo.'
    ]
  },
  {
    title: 'MÓDULO 5: TEORIA DESCOMPLICADA',
    description: 'Entenda a teoria musical de forma simples e direta.',
    iconUrl: 'https://images.unsplash.com/photo-1640595281397-108fd4b070cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bXVzaWMlMjB0aGVvcnl8ZW58MHx8fHwxNzU4NjM3MDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    bulletPoints: [
      'Aprenda sobre escalas, campos harmônicos e intervalos.',
      'Descubra como a teoria pode potencializar sua prática.',
      'Esqueça os métodos chatos e aprenda de forma intuitiva.'
    ]
  },
  {
    title: 'MÓDULO 6: GUIA DE REPERTÓRIO',
    description: 'Um passo a passo para tirar músicas de diferentes estilos.',
    iconUrl: 'https://images.unsplash.com/photo-1573396940747-9f9950fc396e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZWFsJTIwbXVzaWN8ZW58MHx8fHwxNzU4NjY3MDY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    bulletPoints: [
      'Análise de músicas famosas (MPB, Rock, Samba).',
      'Exercícios práticos para aplicar o método em cada estilo.',
      'Dicas para construir seu próprio repertório de ouvido.'
    ]
  },
  {
    title: 'MÓDULO 7: IMPROVISAÇÃO',
    description: 'Crie solos e melodias de forma espontânea.',
    iconUrl: images['module-7'].imageUrl,
    bulletPoints: [
      'Ferramentas para começar a improvisar hoje.',
      'Como usar escalas e arpejos na improvisação.',
      'Desenvolva sua assinatura musical única.'
    ]
  },
  {
    title: 'MÓDULO 8: COMPOSIÇÃO',
    description: 'Transforme suas ideias em músicas completas.',
    iconUrl: images['module-8'].imageUrl,
    bulletPoints: [
      'Técnicas para criar suas próprias melodias.',
      'Como harmonizar suas composições.',
      'Dicas para superar o bloqueio criativo.'
    ]
  }
];

export const ctaContent = [
  {
    title: "O SEGREDO DO OUVIDO MUSICAL",
    subtitle: "Aprenda de uma vez por todas a técnica que grandes músicos usam para tocar qualquer música de ouvido.",
  },
  {
    title: "AULAS AO VIVO",
    subtitle: "Participe de aulas ao vivo para tirar dúvidas e aprofundar seu conhecimento com o acompanhamento do professor.",
  }
];

export const forWhom = [
  "PARA QUEM JÁ TOCA, MAS QUER SE LIBERTAR DAS CIFRAS.",
  "PARA QUEM É INICIANTE E QUER APRENDER DO JEITO CERTO DESDE O COMEÇO.",
  "PARA PROFESSORES QUE QUEREM ENSINAR MAIS DO QUE O BÁSICO.",
  "PARA QUEM TOCA NA IGREJA E PRECISA SE VIRAR NA HORA."
];

export const bonuses = [
  {
    title: "Bônus 1: Comunidade Exclusiva",
    description: "Acesso a um grupo fechado para trocar experiências com outros músicos.",
    imageUrl: images['module-8'].imageUrl,
    imageHint: "music community"
  },
  {
    title: "Bônus 2: Dicionário de Acordes",
    description: "Um guia completo com os acordes essenciais para você consultar sempre que precisar.",
    imageUrl: "https://i.postimg.cc/2j1L3zYC/acordes.png",
    imageHint: "chord dictionary"
  }
]

export const price = {
  specialOfferTitle: "OFERTA ESPECIAL PARA GARANTIR HOJE!",
  launchPromo: "Promoção de lançamento pode encerrar a qualquer momento.",
  original: "DE R$ 147,00",
  mainPrice: "R$ 19,90",
  subPrice: "POR APENAS",
  installments: "PAGAMENTO ÚNICO",
  benefits: [
    "PDF COMPLETO DO MÉTODO TOCAR DE OUVIDO",
    "EXERCÍCIOS DE PERCEPÇÃO AUDITIVA PASSO A PASSO",
    "TREINOS COM MÚSICAS REAIS (LULU SANTOS, DJAVAN, CARTOLA, ETC.)",
    "GUIA PARA MONTAR SEUS PRÓPRIOS ARRANJOS E VERSÕES",
    "EXPLICAÇÕES DE TEORIA MUSICAL DESCOMPLICADA",
    "SEM MENSALIDADE - ACESSO VITALÍCIO",
    "GARANTIA DE 7 DIAS",
    "BÔNUS: GUIA RÁPIDO: COMO TIRAR MÚSICAS EM 10 MINUTOS",
    "BÔNUS: DICIONÁRIO DE ACORDES"
  ]
};

export type Testimonial = {
  name: string;
  avatarUrl: string;
  comment: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: 'João Carlos',
    avatarUrl: images['avatar-1'].imageUrl,
    comment: 'Eu nunca pensei que conseguiria tocar de ouvido. O método é incrível e funciona de verdade. Em poucas semanas eu já estava tirando minhas músicas favoritas!',
    rating: 5,
  },
  {
    name: 'Mariana Silva',
    avatarUrl: images['avatar-2'].imageUrl,
    comment: 'Didática excelente! O professor explica tudo de um jeito muito fácil de entender. Superou minhas expectativas e agora tenho muito mais confiança para tocar.',
    rating: 5,
  },
  {
    name: 'Pedro Almeida',
    avatarUrl: images['avatar-3'].imageUrl,
    comment: 'Sempre foi um sonho meu tocar as músicas que eu gosto sem precisar de cifras. Esse curso tornou isso realidade. Recomendo para todo mundo que ama música.',
    rating: 5,
  }
];

export type Benefit = {
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
    {
        title: 'TOQUE QUALQUER MÚSICA SEM DEPENDER DE CIFRA OU PARTITURA.',
        description: 'Chega de buscar acordes no Google a cada nova música.',
    },
    {
        title: 'DESENVOLVA O OUVIDO MUSICAL MESMO QUE VOCÊ ACHE QUE "NÃO NASCEU COM ISSO".',
        description: 'Ouvir, entender e tocar — tudo isso pode ser treinado.',
    },
    {
        title: 'FUNCIONA PARA QUALQUER INSTRUMENTO.',
        description: 'Violão, teclado, flauta, sax, gaita... o método é universal.',
    },
    {
        title: 'GANHE INDEPENDÊNCIA COMO MÚSICO.',
        description: 'Tocar de ouvido significa liberdade: você não depende mais de ninguém.',
    },
    {
        title: 'MELHORE SUA CRIATIVIDADE E IMPROVISO.',
        description: 'Quando o ouvido se desenvolve, o improviso flui com naturalidade.',
    },
    {
        title: 'ENSINE SEUS ALUNOS DE FORMA MAIS PROFISSIONAL E MODERNA.',
        description: 'Professores que ensinam percepção auditiva saem na frente.',
    },
];
