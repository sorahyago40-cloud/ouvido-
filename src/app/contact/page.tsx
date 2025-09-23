import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Entre em Contato</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Tem alguma dúvida sobre o método? Envie-nos uma mensagem!
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
