import Image from 'next/image';
import Link from 'next/link';
import type { Offer } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

type OfferCardProps = {
  offer: Offer;
};

export default function OfferCard({ offer }: OfferCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/offers/${offer.id}`} className="block">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={offer.imageUrl}
              alt={offer.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={offer.imageHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <Badge variant="secondary" className="mb-2">{offer.category}</Badge>
        <CardTitle className="text-xl font-headline mb-2 leading-tight">
          <Link href={`/offers/${offer.id}`} className="hover:text-primary transition-colors">
            {offer.title}
          </Link>
        </CardTitle>
        <p className="text-muted-foreground text-sm">{offer.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex flex-col items-start">
         <div className="mb-4">
            <span className="text-2xl font-bold text-primary">{offer.price}</span>
            <span className="ml-2 text-muted-foreground line-through">{offer.originalPrice}</span>
         </div>
        <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={`/offers/${offer.id}`}>
            Ver Detalhes
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
