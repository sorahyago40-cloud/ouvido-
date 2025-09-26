
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);


export const heroContent = {
  title: "Liberte Seu Talento Musical: Domine a Música Sem Cifras!",
  subtitle: "Descubra o método que músicos experientes queriam ter aprendido no começo.",
  imageUrl: "https://i.postimg.cc/zBBt5hgh/musica.png",
  imageAlt: "Homem tocando violão no sofá",
  imageHint: "man playing guitar"
};

export type Module = {
  title: string;
  description: string;
  iconUrl: string;
  bulletPoints: string[];
};

export const modules: Module[] = [
  {
    title: 'Módulo 1 – Método Prático para Desenvolver o Ouvido Musical',
    description: '',
    iconUrl: 'https://i.postimg.cc/cL9W2hWS/metodo.png',
    bulletPoints: [
      'Você vai aprender a treinar o ouvido de forma intuitiva, reconhecendo acordes, riffs, frases, solos e arranjos em qualquer estilo.',
      'Tudo direto na escuta, sem depender de cifras ou partituras, desenvolvendo uma percepção musical mais natural.'
    ]
  },
  {
    title: 'Módulo 2 – Exercícios Progressivos que Funcionam em Qualquer Instrumento',
    description: '',
    iconUrl: 'https://i.postimg.cc/QtxnHhg7/cifra.png',
    bulletPoints: [
      'Uma sequência de treinos graduais pensados para se adaptar a qualquer instrumento — do violão ao sax, da guitarra ao teclado.',
      'Os exercícios foram planejados para serem aplicados em qualquer música e contexto, acelerando seu domínio musical.'
    ]
  },
  {
    title: 'Módulo 3 – Estufa de Percepção Auditiva na Prática',
    description: '',
    iconUrl: 'https://i.postimg.cc/RFFXvG9Q/percepcao-corrigido.png',
    bulletPoints: [
        'Aqui a ideia é treinar o ouvido em profundidade, aprendendo a separar instrumentos dentro de uma faixa musical.',
        'Você vai desenvolver sensibilidade para reconhecer timbres, frequências e intensidades, aplicando isso diretamente na prática, sem excesso de teoria.'
    ]
  },
  {
    title: '🎼 Módulo 4 – Treinamento de Escuta com Músicas Reais',
    description: '',
    iconUrl: 'https://i.postimg.cc/kMRL8X3N/treino-com-msc-reais.png',
    bulletPoints: [
      'Nada de exercícios abstratos: neste módulo, você vai praticar com músicas conhecidas de artistas como Cartola, Djavan, Lulu Santos, Garota de Ipanema e muito mais.',
      'Assim, além de treinar, você aplica o aprendizado tocando junto com canções de verdade.'
    ]
  },
  {
    title: '🎸 Módulo 5 – Rotinas de Treino Técnico no Seu Instrumento',
    description: '',
    iconUrl: 'https://i.postimg.cc/J4qxH9nc/rotina.png',
    bulletPoints: [
      'Aprenda a dominar técnicas como vibratos, bends, ligados, palhetada alternada e tapping, sempre com foco em clareza, controle e fluidez.',
      'As rotinas foram organizadas para você evoluir no seu instrumento de forma sólida e progressiva.'
    ]
  },
  {
    title: '📚 Módulo 6 – Conceitos Teóricos Descomplicados e Aplicáveis',
    description: '',
    iconUrl: 'https://i.postimg.cc/4xY8CWf6/teoria.png',
    bulletPoints: [
      'A teoria musical aqui é simples e prática: apenas o que você realmente precisa para entender o que ouve e aplicar no seu instrumento.',
      'Escalas, harmonia e fundamentos são apresentados sem enrolação, para virar conhecimento aplicado e não apenas teoria decorada.'
    ]
  },
  {
    title: '🎶 Módulo 7 – Guia para Transformar Qualquer Música em Aprendizado Técnico',
    description: '',
    iconUrl: 'https://i.postimg.cc/0QVmyqZb/SOLOS-E-ARRANJOS.png',
    bulletPoints: [
      'Cada música pode se tornar um exercício.',
      'Neste módulo você vai aprender a extrair solos, levadas, arranjos e acordes, mesmo quando parecem difíceis, usando uma abordagem que respeita seu tempo de evolução.'
    ]
  },
  {
    title: '🎤 Módulo 8 – Método Flexível para Quem Toca em Diferentes Ambientes',
    description: '',
    iconUrl: 'https://i.postimg.cc/RVgMpZh3/ambiente.png',
    bulletPoints: [
      'Seja tocando sozinho, em grupo, na igreja ou em bares, este método foi feito para se encaixar em qualquer cenário musical.',
      'O conteúdo é tão versátil que você pode aplicar no seu estudo individual ou até usar para ensinar, se for professor.'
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
    imageUrl: "https://i.postimg.cc/PrbpMRC6/guia.png",
    imageHint: "music community"
  },
  {
    title: "Bônus 2: Dicionário de Acordes",
    description: "Um guia completo com os acordes essenciais para você consultar sempre que precisar.",
    imageUrl: "https://i.postimg.cc/GhS06cT9/dicionario.png",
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
