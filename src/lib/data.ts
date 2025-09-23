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
