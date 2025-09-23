"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { categories, type Offer } from '@/lib/data';
import OfferCard from '@/components/offer-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function OfferList({ initialOffers }: { initialOffers: Offer[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('query') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (searchTerm) {
      params.set('query', searchTerm);
    } else {
      params.delete('query');
    }
    if (category !== 'all') {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    // Use timeout to debounce search
    const handler = setTimeout(() => {
      router.replace(`/offers?${params.toString()}`);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm, category, router, searchParams]);

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
        <Input
          type="search"
          placeholder="Busque por título ou descrição..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2"
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-auto">
            <SelectValue placeholder="Selecione uma categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Categorias</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {initialOffers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">Nenhuma oferta encontrada.</p>
          <p className="text-muted-foreground">Tente ajustar seus filtros de busca.</p>
        </div>
      )}
    </div>
  );
}
