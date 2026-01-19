import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "WhatsApp",
      value: "(13) 99760-0704",
      href: "https://wa.me/5513997600704",
    },
    {
      icon: MapPin,
      label: "Atendimento Presencial",
      value: "Campinas - SP",
      href: null,
    },
  ];

  return (
    <section id="contato" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Entre em Contato
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed mb-12">
            O primeiro passo é o mais importante. Entre em contato para agendar 
            sua sessão ou tirar dúvidas sobre o processo terapêutico.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-foreground/80"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <info.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  {info.href ? (
                    <a
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="font-medium">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-10 py-6 text-lg"
          >
            <a
              href="https://wa.me/5513997600704"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle size={24} />
              Conversar pelo WhatsApp
            </a>
          </Button>

          <p className="mt-8 text-sm text-muted-foreground">
            Matheus Fontes Escobar — CRP 06/219802
          </p>
        </div>
      </div>
    </section>
  );
};
