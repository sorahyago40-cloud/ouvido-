import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { heroContent, modules, ctaContent, bonuses, price, forWhom } from '@/lib/data';
import CountdownTimer from '@/components/countdown-timer';

export default async function Home() {
  return (
    <>
      <CountdownTimer />
      {/* Hero Section */}
      <section className="relative w-full flex items-center justify-center text-center text-white overflow-hidden bg-black py-48 md:py-64">
        <div className="absolute inset-0">
          <Image
            src={heroContent.imageUrl}
            alt={heroContent.imageAlt}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroContent.imageHint}
          />
        </div>
        <div className="relative z-10 p-4 container mx-auto flex flex-col items-center justify-end h-full">
          <div className="max-w-3xl mx-auto">
            <h1 
              className="text-4xl md:text-6xl font-headline uppercase tracking-tight text-neutral-800"
              style={{
                textShadow: '2px 2px 0 #FFF, -2px -2px 0 #FFF, 2px -2px 0 #FFF, -2px 2px 0 #FFF'
              }}
            >
              <span className="text-accent">Liberte Seu Talento Musical:</span> Domine a Música Sem <span className="text-blue-400">Cifras!</span>
            </h1>
            <p 
              className="mt-4 text-lg md:text-xl font-semibold text-neutral-800"
              style={{
                textShadow: '1px 1px 0 #FFF, -1px -1px 0 #FFF, 1px -1px 0 #FFF, -1px 1px 0 #FFF'
              }}
            >
              {heroContent.subtitle}
            </p>
            <Button asChild size="lg" variant="accent" className="font-bold w-full max-w-md mt-8">
                <Link href="#price">Sim! Quero Liberdade Musical!</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Modules Section */}
          <section id="method" className="scroll-mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                O QUE VOCÊ TERÁ ACESSO
              </h2>
            </div>
            
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {modules.map((module, index) => (
                <div key={index} className="bg-card p-6 rounded-lg border shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col items-center text-center md:text-left md:items-start gap-4">
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                       <Image 
                        src={module.iconUrl} 
                        alt={`Ícone ${module.title}`}
                        width={40}
                        height={40}
                        className="object-contain"
                       />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary">{module.title}</h3>
                      <p className="mt-2 text-muted-foreground">{module.description}</p>
                      <ul className="mt-4 space-y-2 text-left">
                        {module.bulletPoints.map((point, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
               O QUE VOCÊ VAI <span className="text-primary">APRENDER</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {ctaContent.map((cta, index) => (
                <div key={index} className="bg-card border rounded-lg p-8 text-center flex flex-col items-center shadow-lg">
                  <h3 className="text-2xl font-bold text-primary">{cta.title}</h3>
                  <p className="mt-2 text-muted-foreground flex-grow">{cta.subtitle}</p>
                  <Button asChild size="lg" variant="accent" className="font-bold w-full mt-8">
                    <Link href="#price">GARANTIR O MEU AGORA!</Link>
                  </Button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

       {/* For Whom Section */}
      <div className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
                ESSE MATERIAL É PARA <span className="text-primary">VOCÊ</span>:
              </h2>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {forWhom.map((text, index) => (
                  <div key={index} className="bg-accent text-accent-foreground rounded-lg p-8 text-center flex flex-col items-center justify-center shadow-lg min-h-[180px]">
                    <p className="text-2xl font-bold uppercase">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bonus Section */}
      <div className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
               BÔNUS <span className="text-accent">ESPECIAIS</span> PARA GARANTIR HOJE!
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {bonuses.map((bonus, index) => (
                <div key={index} className="bg-card border rounded-lg p-6 flex flex-col md:flex-row items-center gap-6 shadow-lg">
                  <Image 
                    src={bonus.imageUrl}
                    alt={bonus.title}
                    width={150}
                    height={150}
                    className="rounded-md object-cover"
                    data-ai-hint={bonus.imageHint}
                  />
                  <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold">{bonus.title}</h3>
                    <p className="mt-2 text-muted-foreground">{bonus.description}</p>
                    <p className="mt-4 text-3xl font-black text-green-500">GRÁTIS</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* Price Section */}
      <div className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <section id="price" className="max-w-2xl mx-auto bg-card border rounded-2xl p-8 shadow-2xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-primary">OFERTA ESPECIAL PARA GARANTIR HOJE!</h2>
              <p className="mt-4 text-2xl text-muted-foreground line-through">{price.original}</p>
              <p className="mt-2 text-5xl md:text-6xl font-black text-accent">{price.promo}</p>
              <p className="mt-2 text-lg font-semibold">{price.installments}</p>
              
              <ul className="mt-8 space-y-3 text-left max-w-md mx-auto">
                {price.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild size="lg" className="font-bold text-lg mt-8 w-full bg-green-600 hover:bg-green-700 text-white">
                <Link href="#">GARANTA AGORA! - VAGAS LIMITADAS</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
