import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);

export type Offer = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'electronics' | 'clothing' | 'food';
  price: string;
  originalPrice: string;
  imageUrl: string;
  imageHint: string;
  link: string;
  isFeatured: boolean;
};

export const offers: Offer[] = [
  {
    id: '1',
    title: 'Smartphone X-Pro',
    description: 'A mais recente tecnologia na palma da sua mão.',
    longDescription: 'O Smartphone X-Pro vem com uma tela Super AMOLED de 6.7 polegadas, 256GB de armazenamento e o mais novo processador para um desempenho incrível. A câmera tripla de 108MP captura fotos e vídeos em 8K.',
    category: 'electronics',
    price: 'R$ 4.499,90',
    originalPrice: 'R$ 5.999,90',
    imageUrl: images['electronics-1'].imageUrl,
    imageHint: images['electronics-1'].imageHint,
    link: '#',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Jaqueta de Couro Vintage',
    description: 'Estilo e elegância para qualquer ocasião.',
    longDescription: 'Feita com couro genuíno da mais alta qualidade, esta jaqueta vintage oferece um look clássico e atemporal. Perfeita para climas mais frios, adicionando um toque de sofisticação ao seu guarda-roupa.',
    category: 'clothing',
    price: 'R$ 499,90',
    originalPrice: 'R$ 799,90',
    imageUrl: images['clothing-1'].imageUrl,
    imageHint: images['clothing-1'].imageHint,
    link: '#',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Combo Burger Gourmet',
    description: 'O melhor hambúrguer artesanal da cidade.',
    longDescription: 'Desfrute de um hambúrguer de 200g de carne Angus, queijo cheddar, bacon crocante, picles, cebola caramelizada em um pão de brioche. Acompanha batatas fritas e refrigerante.',
    category: 'food',
    price: 'R$ 49,90',
    originalPrice: 'R$ 65,00',
    imageUrl: images['food-1'].imageUrl,
    imageHint: images['food-1'].imageHint,
    link: '#',
    isFeatured: true,
  },
  {
    id: '4',
    title: 'Notebook UltraSlim i7',
    description: 'Potência e portabilidade para o seu dia a dia.',
    longDescription: 'O Notebook UltraSlim vem equipado com processador Intel Core i7, 16GB de RAM, SSD de 512GB e uma tela Full HD de 14 polegadas. Ideal para trabalho, estudos e entretenimento.',
    category: 'electronics',
    price: 'R$ 6.199,00',
    originalPrice: 'R$ 7.500,00',
    imageUrl: images['electronics-2'].imageUrl,
    imageHint: images['electronics-2'].imageHint,
    link: '#',
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Tênis Esportivo Runner 2.0',
    description: 'Conforto e performance para sua corrida.',
    longDescription: 'Projetado para corredores, o Runner 2.0 possui tecnologia de amortecimento avançada e um design leve que se adapta ao seu pé. Perfeito para treinos diários e maratonas.',
    category: 'clothing',
    price: 'R$ 349,90',
    originalPrice: 'R$ 499,90',
    imageUrl: images['clothing-2'].imageUrl,
    imageHint: images['clothing-2'].imageHint,
    link: '#',
    isFeatured: true,
  },
  {
    id: '6',
    title: 'Caixa de Chocolates Artesanais',
    description: 'Uma seleção dos melhores chocolates belgas.',
    longDescription: 'Presenteie quem você ama ou se delicie com esta caixa de 24 chocolates artesanais. Sabores variados que incluem trufa, caramelo salgado, avelã e ganache de framboesa.',
    category: 'food',
    price: 'R$ 129,90',
    originalPrice: 'R$ 160,00',
    imageUrl: images['food-2'].imageUrl,
    imageHint: images['food-2'].imageHint,
    link: '#',
    isFeatured: false,
  },
];

export const categories = [
  {
    name: 'Eletrônicos',
    value: 'electronics',
  },
  {
    name: 'Vestuário',
    value: 'clothing',
  },
  {
    name: 'Alimentação',
    value: 'food',
  }
];

export const getOffers = async ({ query, category }: { query?: string, category?: string }) => {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  let filteredOffers = offers;

  if (category && category !== 'all') {
    filteredOffers = filteredOffers.filter(offer => offer.category === category);
  }

  if (query) {
    filteredOffers = filteredOffers.filter(offer =>
      offer.title.toLowerCase().includes(query.toLowerCase()) ||
      offer.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  return filteredOffers;
};

export const getOfferById = async (id: string) => {
  await new Promise(resolve => setTimeout(resolve, 300)); // Simulate network delay
  return offers.find(offer => offer.id === id);
};

export const getFeaturedOffers = async () => {
    return offers.filter(offer => offer.isFeatured);
}

export const heroImage = images['hero-banner'];
