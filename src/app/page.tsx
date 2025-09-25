
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, Gift, Star } from 'lucide-react';
import { heroContent, modules, ctaContent, bonuses, price, forWhom, benefits } from '@/lib/data';
import CountdownTimer from '@/components/countdown-timer';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default async function Home() {
  return (
    <>
      <CountdownTimer />
      {/* Hero Section */}
      <section className="relative w-full">
        <div className="relative w-full h-[90vh]">
          <Image
            src={heroContent.imageUrl}
            alt={heroContent.imageAlt}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroContent.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 flex items-end justify-center">
            <div className="relative z-10 text-center text-white p-4 pb-16 max-w-4xl mx-auto">
              <h1 
                className="text-4xl md:text-6xl font-bold uppercase tracking-tight"
              >
                <span className="text-accent text-glow">DOMINE QUALQUER MÚSICA </span>
                <span style={{ color: '#ffffff' }}>SEM PRECISAR DE CIFRA.</span>
              </h1>
              <p 
                className="mt-4 text-lg md:text-2xl font-bold text-white drop-shadow-md"
              >
                {heroContent.subtitle}
              </p>
              <Button asChild size="lg" className="font-bold mt-8 text-lg py-4 px-8 rounded-lg cta-glow animate-pulse-forward" style={{ backgroundColor: '#ff6a00' }}>
                <Link href="#price">QUERO DOMINAR A MÚSICA</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="py-16 md:py-24" style={{ backgroundColor: '#6A0B0B' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Modules Section */}
          <section id="method" className="scroll-mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white text-glow">
                VOCÊ TERÁ ACESSO A:
              </h2>
            </div>
            
            <div className="max-w-7xl mx-auto flex justify-center">
              <Carousel 
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl"
              >
                <CarouselContent>
                  {modules.map((module, index) => (
                    <CarouselItem key={module.title} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1 h-full">
                        <div className="bg-card p-4 md:p-6 rounded-lg border shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                          <div className="w-full aspect-square rounded-lg bg-primary/10 flex items-center justify-center mb-4 overflow-hidden">
                            <Image 
                              src={module.iconUrl} 
                              alt={`Ícone ${module.title}`}
                              width={200}
                              height={200}
                              className="object-contain w-full h-full p-2"
                            />
                          </div>
                          <div className="flex flex-col flex-grow">
                            <h3 className={`text-md md:text-xl font-bold text-center ${index === 0 ? 'text-primary' : ''}`}>{module.title}</h3>
                            {index === 0 ? (
                               <div className="mt-2 text-sm text-center flex-grow font-bold">{module.description}</div>
                            ) : (
                              <>
                                <p className="mt-2 text-sm text-muted-foreground text-center hidden sm:block flex-grow">{module.description}</p>
                                <ul className="mt-4 space-y-2 text-left text-sm">
                                  {module.bulletPoints.map((point, i) => (
                                    <li key={i} className="flex items-start">
                                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>

            {/* CTA Section */}
            <div className="flex justify-center pt-8">
              <Button asChild size="lg" className="font-bold text-base md:text-lg py-3 md:py-4 px-4 md:px-6 rounded-lg cta-glow-green bg-green-600 hover:bg-green-700 text-white">
                <Link href="#price">GARANTIR MEU PACK AGORA!</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
      
      {/* Benefits Section */}
      <div className="py-16 md:py-24" style={{ backgroundColor: '#2e435a' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Com esse <span className="text-accent text-glow">MATERIAL</span> você terá!
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className={`rounded-xl p-8 text-center flex flex-col items-center shadow-lg text-white ${
                    index < 2 ? 'bg-accent/90' : index < 4 ? 'bg-primary/90' : 'bg-accent/90'
                  }`}
                >
                  <Star className="w-12 h-12 mb-4 text-white" fill="white" />
                  <h3 className="text-lg font-bold uppercase flex-grow">{benefit.title}</h3>
                  <p className="mt-2 text-sm opacity-90">{benefit.description}</p>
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
      <div className="py-16 md:py-24" style={{ backgroundColor: '#2e435a' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white">{price.specialOfferTitle}</h2>
            <p className="mt-2" style={{ color: '#f8c257', fontWeight: '600' }}>{price.launchPromo}</p>

            <div className="my-6">
              <p className="text-4xl font-bold text-gray-400">
                <span className="animated-strikethrough">{price.original}</span>
              </p>
            </div>
          </div>
          <div className="pb-16 md:pb-24">
            <section id="price" className="max-w-2xl mx-auto bg-card border rounded-2xl p-8 shadow-2xl">
              <div className="text-center">
                <p className="text-2xl font-bold">{price.subPrice}</p>
                <p className="mt-1 text-8xl font-black text-accent">{price.mainPrice}</p>
                <p className="mt-2 text-2xl font-bold">{price.installments}</p>
                <Separator className="my-4 bg-gray-300" />
                
                <ul className="mt-8 space-y-3 text-left max-w-md mx-auto">
                  {price.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center">
                      {benefit.startsWith('BÔNUS:') ? (
                        <Gift className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                      ) : (
                        <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                      )}
                      <span className={`${benefit.startsWith('BÔNUS:') ? 'text-primary font-semibold' : 'font-semibold'}`}>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <Separator className="my-8 bg-gray-300" />
                
                <p className="text-destructive text-sm font-bold flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock mr-2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  Compra 100% segura
                </p>

                <Separator className="my-4 bg-border" />
                
                <Button asChild size="lg" className="font-bold text-lg w-full bg-green-600 hover:bg-green-700 text-white cta-glow-green py-8 mb-4">
                  <Link href="#">GARANTIR O MEU AGORA!</Link>
                </Button>
              </div>
            </section>
        </div>
        </div>
      </div>
    </>
  );
}
