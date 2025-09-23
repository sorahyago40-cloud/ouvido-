"use client";

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Tag, Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/offers', label: 'Ofertas' },
  { href: '/recommendations', label: 'Recomendações' },
  { href: '/contact', label: 'Contato' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = React.useState(searchParams.get('query') || '');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchTerm) {
      params.set('query', searchTerm);
    } else {
      params.delete('query');
    }
    router.push(`/offers?${params.toString()}`);
  };

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-primary">
              <Tag className="h-8 w-8" />
              <span className="font-bold text-xl font-headline">Oferta Prime</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className={cn("font-semibold", pathname === link.href ? "text-primary" : "text-foreground/80")}>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="search"
                placeholder="Buscar ofertas..."
                className="pr-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button type="submit" variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                <Search className="h-5 w-5" />
              </Button>
            </form>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col h-full">
                  <div className="flex justify-between items-center border-b pb-4">
                     <Link href="/" className="flex items-center space-x-2 text-primary">
                        <Tag className="h-8 w-8" />
                        <span className="font-bold text-xl font-headline">Oferta Prime</span>
                    </Link>
                    <SheetClose asChild>
                         <Button variant="ghost" size="icon"><X/></Button>
                    </SheetClose>
                  </div>
                  <div className="flex-grow mt-6 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <SheetClose key={link.href} asChild>
                        <Link
                          href={link.href}
                          className={cn(
                            'text-lg font-medium',
                            pathname === link.href ? 'text-primary' : 'text-foreground/80'
                          )}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                   <form onSubmit={handleSearch} className="relative mt-auto">
                    <Input
                      type="search"
                      placeholder="Buscar ofertas..."
                      className="pr-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Button type="submit" variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                      <Search className="h-5 w-5" />
                    </Button>
                  </form>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
