import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import { heroImage, modules, testimonials, benefits } from '@/lib/data';

export default async function Home() {
  return (
    <>
      <section className="relative w-full flex items-end justify-center text-center text-white overflow-hidden" style={{ height: '100vh' }}>
        <div className="absolute inset-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-blue-950/50" />
        </div>
        <div className="relative z-10 p-4 mb-16 md:mb-20">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter drop-shadow-lg">
              Liberte Seu Talento Musical: <span className="text-accent">Domine</span> a Música Sem Cifras!
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">
              Sinta a música, crie sua própria versão! O método definitivo para músicos que querem ir além.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="accent" className="font-bold text-lg">
                <Link href="#method">
                  Sim! Quero Liberdade Musical!
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
            <section id="method" className="scroll-mt-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">
                  <span className="text-primary">Tenha Acesso</span> a um Método Completo
                </h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                  Um passo a passo organizado para você destravar sua percepção musical e tocar qualquer música de ouvido.
                </p>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-8">
                {modules.map((module, index) => (
                  <div key={index} className="flex flex-col md:flex-row items-center bg-card p-6 rounded-lg border shadow-md hover:shadow-lg transition-shadow duration-300 gap-6 md:gap-8">
                    <div className="md:w-1/3 w-full">
                      <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                         <Image 
                          src={module.imageUrl} 
                          alt={module.subtitle} 
                          width={400}
                          height={225}
                          className="object-cover" 
                          data-ai-hint={module.imageHint}
                         />
                      </div>
                    </div>
                    <div className="md:w-2/3">
                      <h3 className="text-2xl font-bold text-primary">{module.title}: <span className="text-foreground">{module.subtitle}</span></h3>
                      <p className="mt-3 text-muted-foreground">{module.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
        </div>
      </div>

      <div className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
                Com esse <span className="text-accent">MATERIAL</span> você terá!
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {benefits.map((benefit, index) => (
                <div key={index} className={`rounded-xl p-8 text-center flex flex-col items-center justify-center shadow-lg
                  ${index % 2 === 0 ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground'}`}>
                  <div className="mb-4">
                    <Star className="w-10 h-10 text-yellow-400" fill="currentColor" />
                  </div>
                  <h3 className="text-xl font-bold uppercase">{benefit.title}</h3>
                  <p className={`mt-2 text-lg font-semibold ${index % 2 === 0 ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{benefit.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="testimonials" className="scroll-mt-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              O que os alunos estão <span className="text-primary">dizendo</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-card p-6 rounded-lg border flex flex-col">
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
      </div>
    </>
  );
}
