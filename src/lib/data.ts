import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);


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

export const heroImage = images['hero-banner'];

export type Module = {
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const modules: Module[] = [
  {
    title: 'Módulo 1',
    subtitle: 'Piloto Automático para Identificar o Som Ideal',
    description: 'Use o Cérebro para Criar uma Memória Auditiva e Treinar o Ouvido Absoluto. Aprenda a identificar os acordes, os blocos de construção das músicas. Ao dominá-los, você será capaz de tocar praticamente qualquer música popular sem depender de cifras.',
    imageUrl: images['module-1'].imageUrl,
    imageHint: 'brain music'
  },
  {
    title: 'Módulo 2',
    subtitle: 'Exercícios para Qualquer Instrumento',
    description: 'Exercícios para Treinar o Ouvido que Funcionam em Qualquer Instrumento. Os exercícios são projetados para melhorar a sua percepção auditiva, não apenas no violão, mas em qualquer instrumento.',
    imageUrl: images['module-2'].imageUrl,
    imageHint: 'instrument exercise'
  },
  {
    title: 'Módulo 3',
    subtitle: 'Percepção Auditiva na Prática',
    description: 'Guia do Começo ao Fim: Como Aplicar o Treinamento. Você vai aprender o passo a passo de como aplicar as técnicas de treinamento auditivo em músicas reais, para acelerar sua aprendizagem.',
    imageUrl: images['module-3'].imageUrl,
    imageHint: 'listening practice'
  },
  {
    title: 'Módulo 4',
    subtitle: 'Treino com Músicas Reais',
    description: 'O treinamento com músicas que você gosta acelera o aprendizado, pois você já conhece a melodia e o ritmo, tornando mais fácil identificar os padrões de acordes e a estrutura musical.',
    imageUrl: images['module-4'].imageUrl,
    imageHint: 'real music'
  },
  {
    title: 'Módulo 5',
    subtitle: 'Rotinas de Treino e Foco',
    description: 'Para maximizar seu tempo, criamos rotinas de treinamento de 5 a 30 minutos por dia, para que você possa progredir mesmo com uma agenda lotada.',
    imageUrl: images['module-5'].imageUrl,
    imageHint: 'training routine'
  },
  {
    title: 'Módulo 6',
    subtitle: 'Teoria Musical Descomplicada',
    description: 'Sem termos técnicos chatos. Você aprenderá apenas o essencial da teoria musical para conseguir tirar suas músicas de ouvido, de forma prática e direta.',
    imageUrl: images['module-6'].imageUrl,
    imageHint: 'music theory'
  },
  {
    title: 'Módulo 7',
    subtitle: 'Tirar Solos e Arpejos, Mesmo em Músicas Difíceis',
    description: 'Aprenda as técnicas para identificar as notas de solos e arpejos, permitindo que você os reproduza com precisão, mesmo em músicas complexas.',
    imageUrl: images['module-7'].imageUrl,
    imageHint: 'guitar solo'
  },
  {
    title: 'Módulo 8',
    subtitle: 'Ambiente Musical',
    description: 'Você terá acesso a uma comunidade de músicos para tirar dúvidas, compartilhar experiências e evoluir junto com outros alunos.',
    imageUrl: images['module-8'].imageUrl,
    imageHint: 'music community'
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
