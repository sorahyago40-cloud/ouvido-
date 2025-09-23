export default function Footer() {
    return (
      <footer className="bg-card shadow-inner mt-12">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Oferta Prime. Todos os direitos reservados.</p>
        </div>
      </footer>
    );
  }
  