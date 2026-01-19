import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import matheusPhoto from "@/assets/matheus-foto.png";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 md:pt-0">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-accent font-medium mb-3 tracking-wide uppercase text-sm">
              Terapia de Referencial Psicanalítico
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4 leading-tight">
              Matheus Fontes Escobar
            </h1>
            <p className="text-muted-foreground text-sm mb-6">
              CRP 06/219802
            </p>
            <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
              Um espaço de escuta e acolhimento para que você possa se conhecer 
              melhor e elaborar suas questões.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8"
              >
                <a
                  href="https://wa.me/5513997600704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle size={20} />
                  Agendar Consulta
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary/5 font-medium px-8"
              >
                <a href="#sobre">Saiba Mais</a>
              </Button>
            </div>
          </div>

          {/* Photo */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl scale-110" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-secondary shadow-2xl">
                <img
                  src={matheusPhoto}
                  alt="Matheus Fontes Escobar - Psicólogo"
                  className="w-full h-full object-cover object-[center_0%] scale-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
