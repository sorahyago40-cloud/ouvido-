import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getOfferById } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink } from 'lucide-react';

type OfferDetailPageProps = {
  params: { id: string };
};

export default async function OfferDetailPage({ params }: OfferDetailPageProps) {
  const offer = await getOfferById(params.id);

  if (!offer) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
       <Button variant="ghost" asChild className="mb-8">
        <Link href="/offers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Ofertas
        </Link>
       </Button>

      <div className="bg-card rounded-lg shadow-lg overflow-hidden">
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={offer.imageUrl}
            alt={offer.title}
            fill
            className="object-cover"
            data-ai-hint={offer.imageHint}
          />
        </div>
        <div className="p-6 md:p-10">
          <Badge variant="secondary" className="mb-4">{offer.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">{offer.title}</h1>
          
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-4xl font-bold text-primary">{offer.price}</span>
            <span className="text-xl text-muted-foreground line-through">{offer.originalPrice}</span>
          </div>
          
          <div className="prose prose-lg max-w-none text-foreground">
            <p>{offer.longDescription}</p>
          </div>

          <div className="mt-8 pt-6 border-t">
            <Button asChild size="lg" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href={offer.link} target="_blank" rel="noopener noreferrer">
                Ir para a Loja <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
