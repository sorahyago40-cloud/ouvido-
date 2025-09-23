"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Music, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/#method', label: 'O Método' },
  { href: '/#testimonials', label: 'Depoimentos' },
  { href: '/contact', label: 'Contato' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-card/80 shadow-md sticky top-0 z-50 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-primary">
              <Music className="h-8 w-8" />
              <span className="font-bold text-xl uppercase tracking-wider">De Ouvido</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className={cn("font-semibold text-lg", pathname === link.href ? "text-primary" : "text-foreground/80")}>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>

          <div className="hidden md:flex justify-center">
             <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                <Link href="#method">Quero Aprender Agora</Link>
             </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-card">
                <nav className="flex flex-col h-full">
                  <div className="flex justify-between items-center border-b pb-4">
                     <Link href="/" className="flex items-center space-x-2 text-primary">
                        <Music className="h-8 w-8" />
                        <span className="font-bold text-xl uppercase tracking-wider">De Ouvido</span>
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
                            'text-xl font-medium p-2 rounded-md',
                            pathname === link.href ? 'text-primary bg-primary/10' : 'text-foreground/80 hover:bg-secondary'
                          )}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                   <div className="mt-auto">
                     <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                        <Link href="#method">Quero Aprender Agora</Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
