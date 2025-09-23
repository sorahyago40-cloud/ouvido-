export default function Footer() {
    return (
      <footer className="bg-card border-t border-border/50 mt-12">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Método Tocar de Ouvido. Todos os direitos reservados.</p>
        </div>
      </footer>
    );
  }
  