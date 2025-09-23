import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Music } from 'lucide-react';
import { heroImage, testimonials } from '@/lib/data';

export default async function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      <section className="text-center pt-8 md:pt-16">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter drop-shadow-lg">
          Aprenda a Tocar Violão <br />
          <span className="text-primary">de Ouvido</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          Descubra o método simples e direto para tirar músicas de ouvido no violão, mesmo que você esteja começando do zero.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg">
            <Link href="#method">
              Quero Aprender Agora
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary font-bold text-lg">
              <Link href="#testimonials">
                  Ver Depoimentos
              </Link>
          </Button>
        </div>
         <div className="mt-12 w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl">
            <div className="relative aspect-video">
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    priority
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
            </div>
        </div>
      </section>

      <section id="method" className="text-center">
         <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          O que você vai <span className="text-primary">aprender</span>?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card p-6 rounded-lg border border-border/50 text-center">
                <Music className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Identificar Acordes</h3>
                <p className="text-muted-foreground">Treine seu ouvido para reconhecer os acordes mais comuns em qualquer música.</p>
            </div>
             <div className="bg-card p-6 rounded-lg border border-border/50 text-center">
                <Music className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Tirar Solos e Melodias</h3>
                <p className="text-muted-foreground">Aprenda a identificar as notas de solos e melodias para reproduzi-las com perfeição.</p>
            </div>
             <div className="bg-card p-6 rounded-lg border border-border/50 text-center">
                <Music className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Entender a Estrutura</h3>
                <p className="text-muted-foreground">Domine a estrutura das músicas para prever as sequências de acordes.</p>
            </div>
        </div>
      </section>

      <section id="testimonials">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          O que os alunos estão <span className="text-primary">dizendo</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card p-6 rounded-lg border border-border/50 flex flex-col">
              <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-primary fill-primary' : 'text-muted-foreground'}`} />
                  ))}
              </div>
              <p className="text-muted-foreground flex-grow">"{testimonial.comment}"</p>
              <div className="flex items-center mt-6">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <Image src={testimonial.avatarUrl} alt={testimonial.name} width={48} height={48} className="object-cover" />
                </div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
