export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="font-heading text-lg font-semibold text-foreground">
              Matheus Fontes Escobar
            </p>
            <p className="text-sm text-muted-foreground">
              Psicólogo — CRP 06/219802
            </p>
          </div>

          <nav className="flex gap-6">
            <a
              href="#sobre"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Sobre
            </a>
            <a
              href="#abordagem"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Abordagem
            </a>
            <a
              href="#servicos"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Serviços
            </a>
            <a
              href="#contato"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Contato
            </a>
          </nav>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};
