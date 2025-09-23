import { Suspense } from 'react';
import { getOffers } from '@/lib/data';
import OfferList from './offer-list';
import { Skeleton } from '@/components/ui/skeleton';

export default async function OffersPage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    category?: string;
  };
}) {
  const query = searchParams?.query || '';
  const category = searchParams?.category || 'all';

  return (
    <div>
      <h1 className="text-4xl font-bold font-headline mb-8 text-center">Nossas Ofertas</h1>
      <Suspense fallback={<OfferListSkeleton />}>
        <OfferListPageContent query={query} category={category} />
      </Suspense>
    </div>
  );
}

async function OfferListPageContent({ query, category }: { query: string; category: string }) {
  const initialOffers = await getOffers({ query, category });
  return <OfferList initialOffers={initialOffers} />;
}

function OfferListSkeleton() {
  return (
    <div>
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <Skeleton className="h-10 w-full md:w-1/2" />
            <Skeleton className="h-10 w-full md:w-1/4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-4">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-10 w-full" />
            </div>
        ))}
        </div>
    </div>
  );
}
