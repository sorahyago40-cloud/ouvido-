import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedOffers, heroImage } from '@/lib/data';
import OfferCard from '@/components/offer-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const featuredOffers = await getFeaturedOffers();

  return (
    <div className="space-y-16">
      <section className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
            Oferta Prime
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            As melhores ofertas e descontos exclusivos em um só lugar. Comece a economizar agora!
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/offers">
              Ver Todas as Ofertas <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-8">
          Ofertas em Destaque
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
                <Link href="/offers">
                    Ver mais ofertas
                </Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
